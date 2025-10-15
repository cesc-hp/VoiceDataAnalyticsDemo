import DOMPurify from 'dompurify';

const replaceWhitespaceAndNbsp = (str) => {
  const re = new RegExp(String.fromCharCode(160), 'g');
  return str.trim().replace(re, ' ').replace(/\s+/g, ' ');
};

const replaceWhitespace = (str) => {
  const re = new RegExp(String.fromCharCode(160), 'g');
  return str.trim().replace(re, ' ').replace(/  +/g, ' ');
};

const replaceWhitespaceButNewline = (str) => {
  const re = new RegExp(String.fromCharCode(160), 'g');
  return str.trim().replace(re, ' ').replace(/[^\S\r\n]+/g, ' ');
};

/**
 * Generate 2-character name from a long name.
 *
 * Example:
 *
 *    getShortName('Nam Dao'); // 'ND'
 *    getShortName('namdaoduy'); // 'NA'
 *    getShortName('N'); // 'N'
 *    getShortName(''); // ' '
 *
 * @param  {string} name Long name or username.
 * @param  {boolean} [upperCase=true] If true, transform the short name to upper case.
 */
const getShortName = (name, upperCase = true) => {
  let shortName = ' ';
  if (!name) return shortName;
  const nameParts = replaceWhitespaceAndNbsp(name).split(' ');
  if (nameParts.length < 2) {
    shortName = nameParts[0].substring(0, 2);
  } else {
    shortName = `${nameParts[0].substring(0, 1)}${nameParts[1].substring(0, 1)}`;
  }
  if (upperCase) {
    return shortName.toUpperCase();
  }
  return shortName;
};

const capitalizeFirstLetter = string => string.charAt(0).toUpperCase() + string.slice(1);

const titleCase = (str) => {
  const splitStr = str.toLowerCase().split(' ');
  for (let i = 0; i < splitStr.length; i++) {
    // You do not need to check if i is larger than splitStr length, as your for does that for you
    // Assign it back to the array
    splitStr[i] = splitStr[i].charAt(0).toUpperCase() + splitStr[i].substring(1);
  }
  // Directly return the joined string
  return splitStr.join(' ');
};

const insertThousandSeparators = (num) => {
  const [decimal, fraction] = num.toString().split('.');

  if (fraction) {
    return `${decimal.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')}.${fraction}`;
  }

  return decimal.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
};


const escapeHTML = (text) => {
  const replaceTag = (tag) => {
    const tagsToReplace = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
    };

    return tagsToReplace[tag] || tag;
  };

  if (typeof text === 'string') {
    return text.replace(/[&<>]/g, replaceTag);
  }

  return text.toString();
};

const sanitizeHTML = text => DOMPurify.sanitize(text);

const trimCharactersInList = (text, list = []) => {
  let trimmedText = text;

  while (list.includes(trimmedText.charAt(0))) {
    trimmedText = trimmedText.substring(1);
  }

  while (list.includes(trimmedText.charAt(trimmedText.length - 1))) {
    trimmedText = trimmedText.slice(0, -1);
  }

  return trimmedText;
};

export default {
  getShortName,
  replaceWhitespaceAndNbsp,
  capitalizeFirstLetter,
  titleCase,
  replaceWhitespace,
  insertThousandSeparators,
  escapeHTML,
  sanitizeHTML,
  trimCharactersInList,
  replaceWhitespaceButNewline,
};
