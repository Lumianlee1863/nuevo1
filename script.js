
function getZonedNewYear(timeZone) {
    const target = {
        year: 2027,
        month: 1,
        day: 1,
        hour: 0,
        minute: 0,
        second: 0
    };

    const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
    });

    let utc = Date.UTC(2027, 0, 1, 0, 0, 0);

    // Ajustamos hasta encontrar la medianoche local exacta.
    for (let i = 0; i < 3; i++) {
        const parts = formatter.formatToParts(new Date(utc));
        const values = {};

        parts.forEach(p => {
            if (p.type !== 'literal') {
                values[p.type] = Number(p.value);
            }
        });

        const localAsUTC = Date.UTC(
            values.year,
            values.month - 1,
            values.day,
            values.hour,
            values.minute,
            values.second
        );

        const targetAsUTC = Date.UTC(
            target.year,
            target.month - 1,
            target.day,
            target.hour,
            target.minute,
            target.second
        );

        utc += targetAsUTC - localAsUTC;
    }

    return utc;
}

function updateWorldClocks() {
    const now = Date.now();

    regions.forEach(region => {
        const newYear = getZonedNewYear(region.zone);
        let remaining = Math.max(0, newYear - now);

        const days = Math.floor(remaining / 86400000);
        remaining %= 86400000;

        const hours = Math.floor(remaining / 3600000);
        remaining %= 3600000;

        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);

        const element = document.getElementById(region.zone);

        if (element) {
            element.textContent =
                `${days}d ${String(hours).padStart(2, '0')}h ` +
                `${String(minutes).padStart(2, '0')}m ` +
                `${String(seconds).padStart(2, '0')}s`;
        }
    });
}

updateWorldClocks();
setInterval(updateWorldClocks, 1000);
