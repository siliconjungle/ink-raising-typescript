import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as api from '../index.mjs';
test('public package source and dependency boundary',()=>{const unit=api.raise("export function f():number{return 1+2;}",{filename:'public-example.typescript'});assert.equal(unit.dialect,"typescript");assert.equal(unit.source,"export function f():number{return 1+2;}");});
