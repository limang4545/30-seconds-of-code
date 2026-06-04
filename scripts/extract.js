/*
  This is the extractor script that generates the snippets.json and snippetsArchive.json files.
  Run using `npm run extractor`.
*/
// Load modules
const fs = require('fs-extra');
const path = require('path');
const { green } = require('kleur');
const util = require('./util');
const config = require('../config');
const { snippetsToArray, exitIfTravisParentBuild, createListingData } = require('../shared/utils');

// Paths
const SNIPPETS_PATH = `./${config.snippetPath}`;
const SNIPPETS_ARCHIVE_PATH = `./${config.snippetArchivePath}`;
const GLOSSARY_PATH = `./${config.glossaryPath}`;
const OUTPUT_PATH = `./${config.snippetDataPath}`;

// Terminate if parent commit is a Travis build
exitIfTravisParentBuild('NOEXTRACT', 'Snippet extraction terminated, parent commit is a Travis build!');

// Setup everything
let snippets = {},
  snippetsArray = [],
  archivedSnippets = {},
  archivedSnippetsArray = [],
  glossarySnippets = {},
  glossarySnippetsArray = [];
console.time('Extractor');

// Synchronously read all snippets from snippets, snippets_archive and glossary folders and sort them as necessary (case-insensitive)
snippets = util.readSnippets(SNIPPETS_PATH);
snippetsArray = snippetsToArray(snippets);

archivedSnippets = util.readSnippets(SNIPPETS_ARCHIVE_PATH);
archivedSnippetsArray = snippetsToArray(archivedSnippets);

glossarySnippets = util.readSnippets(GLOSSARY_PATH);
glossarySnippetsArray = snippetsToArray(glossarySnippets);

const completeData = {
  data: [...snippetsArray],
  meta: {
    specification: 'http://jsonapi.org/format/',
    type: 'snippetArray',
    scope: SNIPPETS_PATH,
  },
};
const listingData = createListingData(completeData.data, 'snippetListing', 'snippetListingArray', SNIPPETS_PATH);

const archiveCompleteData = {
  data: [...archivedSnippetsArray],
  meta: {
    specification: 'http://jsonapi.org/format/',
    type: 'snippetArray',
    scope: SNIPPETS_ARCHIVE_PATH,
  }
};
const archiveListingData = createListingData(archiveCompleteData.data, 'snippetListing', 'snippetListingArray', SNIPPETS_ARCHIVE_PATH);

const glossaryData = createListingData(glossarySnippetsArray, 'glossaryTerm', 'glossaryTermArray', GLOSSARY_PATH);

// Write files
fs.writeFileSync(
  path.join(OUTPUT_PATH, 'snippets.json'),
  JSON.stringify(completeData, null, 2),
);
fs.writeFileSync(
  path.join(OUTPUT_PATH, 'snippetList.json'),
  JSON.stringify(listingData, null, 2),
);

fs.writeFileSync(
  path.join(OUTPUT_PATH, 'archivedSnippets.json'),
  JSON.stringify(archiveCompleteData, null, 2),
);
fs.writeFileSync(
  path.join(OUTPUT_PATH, 'archivedSnippetList.json'),
  JSON.stringify(archiveListingData, null, 2),
);

fs.writeFileSync(
  path.join(OUTPUT_PATH, 'glossaryTerms.json'),
  JSON.stringify(glossaryData, null, 2),
);

// Display messages and time
console.log(`${green('SUCCESS!')} JSON data files generated!`);
console.timeEnd('Extractor');
