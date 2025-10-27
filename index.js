const fs = require('fs');
const { Command } = require('commander');

const program = new Command();
program
    .name('file-manager')
    .description('A simple CLI for file management')
    .version('0.8.0');

program.command('count')
    .description('Count the number of lines in a file')
    .argument('<file>', 'File to count')
    .action((file) => {
        fs.readFile(file, 'utf-8', (err, data) => {
            if(err){
                console.error(`Error reading file: ${err.message}`);
                return;
            }
            else {
                const lineCount = data.split('\n').length;
                console.log(`File ${file} has ${lineCount} lines.`);
            }
            
        })
    });
    program.parse();