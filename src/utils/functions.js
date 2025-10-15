const shuffle = array => {
    let currentIndex = array.length, randomIndex;

    // While there remain elements to shuffle...
    while (currentIndex !== 0) {

        // Pick a remaining element...
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // And swap it with the current element.
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
};

const formatter = {
    insertThousandSeparators: (num) => {
        const [decimal, fraction] = num.toString().split('.');

        if (fraction) {
            return `${decimal.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')}.${fraction}`;
        }

        return decimal.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
    },
    escapeHTML: (value = "") => {
        return String(value).replace('&', '&amp;')
            .replace('<', '&lt;')
            .replace('>', '&gt;')
            .replace('"', '&quot;')
            .replace("'", '&#039;');
    }
}

export {
    shuffle,
    formatter
}