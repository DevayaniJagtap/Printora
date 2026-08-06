import test from 'node:test';
import assert from 'node:assert/strict';
import { parseUploadResponseBody } from './uploadIfNeeded';

test('parseUploadResponseBody returns a friendly error for empty bodies', () => {
  assert.deepEqual(parseUploadResponseBody(''), {
    success: false,
    error: 'Upload failed. Please try again.',
  });
});

test('parseUploadResponseBody preserves success payloads', () => {
  assert.deepEqual(parseUploadResponseBody('{"success":true,"data":{"name":"x","previewUrl":"/uploads/x.png"}}'), {
    success: true,
    data: { name: 'x', previewUrl: '/uploads/x.png' },
  });
});
