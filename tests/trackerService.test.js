const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const TrackerService = require('../src/trackerService.js');

describe('TrackerService unit tests', () => {
  describe('Successful lookups', () => {
    test('should return Processing for PKG-1001', () => {
      const result = TrackerService.getPackageStatus('PKG-1001');
      assert.equal(result.success, true);
      assert.deepEqual(result.data, {
        trackingNumber: 'PKG-1001',
        status: 'Processing'
      });
    });

    test('should return In Transit for PKG-1002', () => {
      const result = TrackerService.getPackageStatus('PKG-1002');
      assert.equal(result.success, true);
      assert.deepEqual(result.data, {
        trackingNumber: 'PKG-1002',
        status: 'In Transit'
      });
    });

    test('should return Out for Delivery for PKG-1003', () => {
      const result = TrackerService.getPackageStatus('PKG-1003');
      assert.equal(result.success, true);
      assert.deepEqual(result.data, {
        trackingNumber: 'PKG-1003',
        status: 'Out for Delivery'
      });
    });

    test('should return Delivered for PKG-1004', () => {
      const result = TrackerService.getPackageStatus('PKG-1004');
      assert.equal(result.success, true);
      assert.deepEqual(result.data, {
        trackingNumber: 'PKG-1004',
        status: 'Delivered'
      });
    });

  });

  describe('Validation and exact matching', () => {
    test('returns not found for a valid unknown tracking number', () => {
      const result = TrackerService.getPackageStatus('PKG-9999');
      assert.equal(result.success, false);
      assert.equal(result.error, 'Package not found. Please check the tracking number.');
      assert.equal(result.data, undefined);
    });

    test('returns a validation error for an empty string', () => {
      const result = TrackerService.getPackageStatus('');
      assert.equal(result.success, false);
      assert.equal(result.error, 'Please enter a tracking number.');
    });

    test('should return validation error for whitespace-only string', () => {
      const result = TrackerService.getPackageStatus('    ');
      assert.equal(result.success, false);
      assert.equal(result.error, 'Please enter a tracking number.');
    });

    test('should return validation error for non-string input', () => {
      const result = TrackerService.getPackageStatus(null);
      assert.equal(result.success, false);
      assert.equal(result.error, 'Invalid input. Please enter a valid tracking number.');
    });

    test('rejects lowercase exact-match variants as unknown', () => {
      const result = TrackerService.getPackageStatus('pkg-1001');
      assert.equal(result.success, false);
      assert.equal(result.error, 'Package not found. Please check the tracking number.');
    });

    test('rejects surrounding whitespace rather than normalizing it', () => {
      const result = TrackerService.getPackageStatus(' PKG-1001 ');
      assert.equal(result.success, false);
      assert.equal(result.error, 'Invalid tracking number. Use 5–20 letters, digits, or hyphens.');
    });

    test('accepts 5-character and 20-character boundaries', () => {
      const notFound = 'Package not found. Please check the tracking number.';
      for (const boundary of ['ABCDE', 'AAAAAAAAAAAAAAAAAAAA']) {
        const result = TrackerService.getPackageStatus(boundary);
        assert.equal(result.success, false);
        assert.equal(result.error, notFound);
      }
    });

    test('rejects values below and above length boundaries', () => {
      const invalidShort = TrackerService.getPackageStatus('ABCD');
      const invalidLong = TrackerService.getPackageStatus('AAAAAAAAAAAAAAAAAAAAA');
      assert.equal(invalidShort.error, 'Invalid tracking number. Use 5–20 letters, digits, or hyphens.');
      assert.equal(invalidLong.error, 'Invalid tracking number. Use 5–20 letters, digits, or hyphens.');
    });

    test('rejects disallowed characters', () => {
      const result = TrackerService.getPackageStatus('PKG_1001');
      assert.equal(result.success, false);
      assert.equal(result.error, 'Invalid tracking number. Use 5–20 letters, digits, or hyphens.');
    });

    test('does not allow inherited or prototype keys to match', () => {
      assert.equal(TrackerService.getPackageStatus('toString').success, false);
      assert.equal(TrackerService.getPackageStatus('__proto__').success, false);
      assert.equal(TrackerService.getPackageStatus('constructor').success, false);
    });
  });

  describe('Sample Keys Helper', () => {
    test('should return list of all 4 sample tracking keys', () => {
      const samples = TrackerService.getSampleTrackingNumbers();
      assert.equal(samples.length, 4);
      assert.deepEqual(samples, ['PKG-1001', 'PKG-1002', 'PKG-1003', 'PKG-1004']);
    });
  });
});

//test
