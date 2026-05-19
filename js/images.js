/**
 * Image paths for Vihill Hotel static site.
 * Files live in assets/images/ (see filenames on disk).
 */
(function (global) {
  'use strict';

  var base = 'assets/images/';

  global.VihillImages = {
    hero: base + 'Vihillheroimage.png',
    about: base + 'vihilllivingroom.png',
    rooms: {
      standard: base + 'vihillstandard.png',
      deluxe: base + 'vihilldulexeroom.png',
      executive: base + 'vihillexecutiveroom.png',
    },
    gallery: [
      base + 'vihillroom.png',
      base + 'vihillroom2.png',
      base + 'vihillroom3.png',
      base + 'vihillroomview.png',
      base + 'vihilloutview.png',
      base + 'vihillexecutiveroom2.png',
      base + 'vihillwashroom.png',
      base + 'vihillwashroom1.png',
      base + 'vihillwashroom2.png',
      base + 'vihillwashroom%20(2).png',
    ],
  };
})(typeof window !== 'undefined' ? window : this);
