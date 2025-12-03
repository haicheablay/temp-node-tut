// npm -globle command, comes with node
// npm --version
// local dependency -use it only in this particular project
// npm i <packageName>
 

// blobal dependency - use it in any project

// npm install -g <packageName>
// sudo npm install -g <packageName> (mac)

//Package.json -manifest file (stores important info about project/package)
// manual approach (create package.json in the root, create properties etc)
// npm init (step by step, press enter to skip)
// npm init -y (everything default)


// git init
//git add .
// git commit -m "first commit"
//  git remote add origin https://github.com/haicheablay/temp-node-tut.git
// git branch -M main
// git push -u origin main

// git push

const _ = require('lodash');

const items = [1,[2,[3,[4]]]]
const newItems = _.flattenDeep(items);
console.log(newItems)