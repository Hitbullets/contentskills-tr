#!/usr/bin/env node
// Word-level transcript of a recording, made locally (faster-whisper, pipeline/transcribe.py):
//   node pipeline/transcribe.mjs <video or audio file> <words.json> [--language en|tr] [--model small.en|small]
import {resolve} from 'node:path';
import {transcribe} from './cut.mjs';

try {
  const argv = process.argv.slice(2), [media, output] = argv;
  if (!media || !output) throw Error('Usage: node pipeline/transcribe.mjs <video or audio file> <words.json> [--language en|tr] [--model small.en|small]');
  const options = {};
  for (let i = 2; i < argv.length; i++) {
    if (!['--language', '--model'].includes(argv[i]) || !argv[i + 1]) throw Error(`Unknown or incomplete option: ${argv[i]}`);
    options[argv[i].slice(2)] = argv[++i];
  }
  transcribe(resolve(media), resolve(output), options);
} catch (error) { console.error(error.message); process.exitCode = 1; }
