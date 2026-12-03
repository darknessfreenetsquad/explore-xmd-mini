// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["p2","ping2","botstatus2","statusbot2"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        const used = process.memoryUsage();
        const cpus = os.cpus().map(cpu => {
            cpu.total = Object.keys(cpu.times).reduce((last, type) => last + cpu.times[type], 0);
            return cpu;
        });
        
        const cpu = cpus.reduce((last, cpu, _, { length }) => {
            last.total += cpu.total;
            last.speed += cpu.speed / length;
            last.times.user += cpu.times.user;
            last.times.nice += cpu.times.nice;
            last.times.sys += cpu.times.sys;
            last.times.idle += cpu.times.idle;
            last.times.irq += cpu.times.irq;
            return last;
        }, {
            speed: 0,
            total: 0,
            times: {
                user: 0,
                nice: 0,
                sys: 0,
                idle: 0,
                irq: 0
            }
        });
        
        let timestamp = speed();
        let latensi = speed() - timestamp;
        neww = performance.now();
        oldd = performance.now();
    
        respon = `
    📡 *Response Speed*: ${latensi.toFixed(4)} _seconds_
    🕒 ${oldd - neww} _milliseconds_
    ⏱ *Runtime*: ${runtime(process.uptime())}
    
    💻 *Server Info*
    🗄 *RAM Usage*: ${formatp(os.totalmem() - os.freemem())} / ${formatp(os.totalmem())}
    
    🛠 *NodeJS Memory Usage*
    ${Object.keys(used)
        .map(
            (key, _, arr) =>
                `${key.padEnd(Math.max(...arr.map(v => v.length)), ' ')}: ${formatp(used[key])}`
        )
        .join('\n')}
    
    ${cpus[0] ? `🖥️ *Total CPU Usage*
    ${cpus[0].model.trim()} (${cpu.speed} MHz)
    ${Object.keys(cpu.times)
        .map(
            type =>
                `- ${type.padEnd(6)}: ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`
        )
        .join('\n')}
    
    *CPU Core(s) Usage* (${cpus.length} Core CPU)
    ${cpus
        .map(
            (cpu, i) =>
                `${i + 1}. ${cpu.model.trim()} (${cpu.speed} MHz)\n${Object.keys(cpu.times)
                    .map(
                        type =>
                            `- ${type.padEnd(6)}: ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`
                    )
                    .join('\n')}`
        )
        .join('\n\n')}` : ''}`.trim();
    
        replygcxlicon(respon);
    }
    
  }
}

module.exports = { commands, handler };
