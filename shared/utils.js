const config = require('../config');
const { green } = require('kleur');

// Capitalizes the first letter of a string
const capitalize = (str, lowerRest = false) =>
  str.slice(0, 1).toUpperCase() +
  (lowerRest ? str.slice(1).toLowerCase() : str.slice(1));

// Optimizes nodes in an HTML string by merging adjacent same-type token spans
const optimizeNodes = (data, regexp, replacer) => {
  let count = 0;
  let output = data;
  do {
    output = output.replace(regexp, replacer);
    count = 0;
    while (regexp.exec(output) !== null) ++count;
  } while (count > 0);
  return output;
};

// Extracts raw code block contents from a markdown string
const extractRawCodeBlocks = str => {
  const regex = /```[.\S\s]*?```/g;
  let results = [];
  let m = null;
  while ((m = regex.exec(str)) !== null) {
    if (m.index === regex.lastIndex) regex.lastIndex += 1;

    m.forEach((match, groupIndex) => {
      results.push(match);
    });
  }
  const replacer = new RegExp(
    `\`\`\`${config.language}([\\s\\S]*?)\`\`\``,
    'g',
  );
  results = results.map(v => v.replace(replacer, '$1').trim());
  return results;
};

// Converts a snippets object (keyed by filename) to an array of snippet values
const snippetsToArray = snippets =>
  Object.keys(snippets).reduce((acc, key) => {
    acc.push(snippets[key]);
    return acc;
  }, []);

// Checks if parent commit is a Travis build and exits early if so
const exitIfTravisParentBuild = (label, description) => {
  const isTravisCI = 'TRAVIS' in process.env && 'CI' in process.env;
  if (
    isTravisCI &&
    /^Travis build: \d+/g.test(process.env['TRAVIS_COMMIT_MESSAGE'])
  ) {
    console.log(`${green(label)} ${description}`);
    process.exit(0);
  }
};

// Maps snippet data to a listing format with metadata
const createListingData = (data, itemType, metaType, scope) => ({
  data: data.map(v => ({
    id: v.id,
    type: itemType,
    title: v.title,
    attributes: {
      text: v.attributes.text,
      tags: v.attributes.tags,
    },
    meta: {
      hash: v.meta.hash,
    },
  })),
  meta: {
    specification: 'http://jsonapi.org/format/',
    type: metaType,
    scope,
  },
});

module.exports = {
  capitalize,
  optimizeNodes,
  extractRawCodeBlocks,
  snippetsToArray,
  exitIfTravisParentBuild,
  createListingData,
};
