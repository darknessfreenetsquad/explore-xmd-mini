'use strict';

const { jidNormalizedUser } = require('@whiskeysockets/baileys');

class MessageList {
  constructor() {
    this.array = [];
  }

  get(id) {
    return this.array.find((message) => message?.key?.id === id);
  }

  upsert(message, mode = 'append') {
    const existing = this.array.findIndex((item) => item?.key?.id === message?.key?.id);
    if (existing >= 0) this.array.splice(existing, 1);
    if (mode === 'prepend') this.array.unshift(message);
    else this.array.push(message);
  }

  updateAssign(id, update) {
    const message = this.get(id);
    if (!message) return false;
    Object.assign(message, update);
    return true;
  }

  filter(predicate) {
    this.array = this.array.filter(predicate);
    return this;
  }

  clear() {
    this.array.length = 0;
  }
}

class ChatCollection {
  constructor() {
    this.items = new Map();
  }

  all() {
    return [...this.items.values()];
  }

  get(id) {
    return this.items.get(id);
  }

  clear() {
    this.items.clear();
  }

  insertIfAbsent(...chats) {
    const inserted = [];
    for (const chat of chats) {
      if (chat?.id && !this.items.has(chat.id)) {
        this.items.set(chat.id, chat);
        inserted.push(chat);
      }
    }
    return inserted;
  }

  upsert(...chats) {
    for (const chat of chats) {
      if (!chat?.id) continue;
      this.items.set(chat.id, { ...(this.items.get(chat.id) || {}), ...chat });
    }
  }

  update(id, updater) {
    const chat = this.items.get(id);
    if (!chat) return false;
    updater(chat);
    return true;
  }

  deleteById(id) {
    this.items.delete(id);
  }
}

function makeInMemoryStore({ logger } = {}) {
  const chats = new ChatCollection();
  const messages = Object.create(null);
  const contacts = Object.create(null);
  const groupMetadata = Object.create(null);
  const presences = Object.create(null);
  const state = { connection: 'close' };
  const log = logger || { debug() {}, error() {} };

  const messageList = (jid) => {
    if (!messages[jid]) messages[jid] = new MessageList();
    return messages[jid];
  };

  const bind = (ev) => {
    ev.on('connection.update', (update) => Object.assign(state, update));
    ev.on('contacts.upsert', (updates) => {
      for (const contact of updates || []) {
        if (contact?.id) contacts[contact.id] = { ...(contacts[contact.id] || {}), ...contact };
      }
    });
    ev.on('contacts.update', (updates) => {
      for (const update of updates || []) {
        if (update?.id) contacts[update.id] = { ...(contacts[update.id] || {}), ...update };
      }
    });
    ev.on('chats.upsert', (updates) => chats.upsert(...(updates || [])));
    ev.on('chats.update', (updates) => {
      for (const update of updates || []) chats.update(update.id, (chat) => Object.assign(chat, update));
    });
    ev.on('chats.delete', (ids) => {
      for (const item of ids || []) chats.deleteById(typeof item === 'string' ? item : item.id);
    });
    ev.on('presence.update', ({ id, presences: update } = {}) => {
      if (id) presences[id] = { ...(presences[id] || {}), ...(update || {}) };
    });
    ev.on('messages.upsert', ({ messages: updates, type } = {}) => {
      if (!['append', 'notify'].includes(type)) return;
      for (const message of updates || []) {
        const jid = jidNormalizedUser(message?.key?.remoteJid);
        if (!jid) continue;
        messageList(jid).upsert(message, 'append');
        if (type === 'notify' && !chats.get(jid)) chats.upsert({ id: jid, unreadCount: 1 });
      }
    });
    ev.on('messages.update', (updates) => {
      for (const { key, update } of updates || []) {
        const jid = jidNormalizedUser(key?.remoteJid);
        if (jid) messageList(jid).updateAssign(key.id, update || {});
      }
    });
    ev.on('messages.delete', (item = {}) => {
      if (item.all) return messageList(item.jid).clear();
      for (const key of item.keys || []) {
        const list = messageList(key.remoteJid);
        list.filter((message) => !item.keys.some((deleted) => deleted.id === message?.key?.id));
      }
    });
    ev.on('groups.update', (updates) => {
      for (const update of updates || []) {
        if (update?.id) groupMetadata[update.id] = { ...(groupMetadata[update.id] || {}), ...update };
      }
    });
    ev.on('group-participants.update', ({ id, participants, action } = {}) => {
      const metadata = groupMetadata[id];
      if (!metadata || !Array.isArray(metadata.participants)) return;
      if (action === 'add') metadata.participants.push(...(participants || []).map((jid) => ({ id: jid })));
      if (action === 'remove') metadata.participants = metadata.participants.filter((item) => !(participants || []).includes(item.id));
      if (action === 'promote' || action === 'demote') {
        for (const participant of metadata.participants) {
          if ((participants || []).includes(participant.id)) participant.admin = action === 'promote' ? 'admin' : null;
        }
      }
    });
    log.debug('Bound local compatibility store to Baileys events');
  };

  return {
    chats,
    messages,
    contacts,
    groupMetadata,
    presences,
    state,
    bind,
    loadMessage: async (jid, id) => messageList(jid).get(id),
    loadMessages: async (jid, count) => messageList(jid).array.slice(-count),
    mostRecentMessage: async (jid) => messageList(jid).array.at(-1),
  };
}

module.exports = { makeInMemoryStore };
