import type { Painting } from './types';

/**
 * Starter catalogue — the J Arts paintings bundled with the site (images in /public/paintings).
 * Used when Supabase is not configured or the `paintings` table is empty, so the site
 * always has content. Once paintings are added in Supabase, this file is no longer used.
 * Prices are left empty on purpose — add them in Supabase when you want them shown.
 */
export const SAMPLE_PAINTINGS: Painting[] = [
  {
    id: 'goddess-saraswati',
    title: 'Goddess Saraswati',
    category: 'Goddesses',
    price: null,
    image_url: '/paintings/saraswati.webp',
    description:
      'Saraswati, the goddess of knowledge, music and the arts, sits serenely on a white lotus playing the veena, her four hands holding prayer beads and a scroll. A white swan rests beside her and a book lies on a lotus leaf below. The deep blue arch is framed in raised gold relief set with red and green stones — a graceful painting for study rooms, music spaces and puja rooms.',
  },
  {
    id: 'lord-venkateswara-black-gold',
    title: 'Lord Venkateswara — Black & Gold',
    category: 'Vishnu',
    price: null,
    image_url: '/paintings/venkateswara-black-gold.webp',
    description:
      'Lord Venkateswara, the beloved form of Vishnu worshipped at Tirumala, stands beneath a richly worked gold arch topped with a kirtimukha crest. The tall crown, flower garlands, the white namam and heavy temple jewellery are all rendered in raised gold relief against a bold black ground, within an ornate gold lattice border. A statement piece for a prayer room or entrance.',
  },
  {
    id: 'goddess-lakshmi-pink-lotus',
    title: 'Goddess Lakshmi — Pink Lotus',
    category: 'Goddesses',
    price: null,
    image_url: '/paintings/lakshmi-pink-lotus.webp',
    description:
      'Lakshmi, goddess of wealth and auspiciousness, sits on a fully open pink lotus holding lotus buds in two hands while the lower hands bestow blessings. She is framed by a gold arch with green drapes and a glowing halo, with small lotuses floating in the water below. A classic, welcoming painting for homes and offices.',
  },
  {
    id: 'radha-krishna',
    title: 'Radha Krishna',
    category: 'Krishna',
    price: null,
    image_url: '/paintings/radha-krishna.webp',
    description:
      'Krishna plays his flute as Radha sways beside him, the divine couple shown in a moment of graceful movement. Layered, sculpted scrollwork surrounds the figures, with finely detailed jewellery and flowing garments in rich yellow, magenta and green. A joyful artwork symbolising love and devotion.',
  },
  {
    id: 'lord-venkateswara-blue-arch',
    title: 'Lord Venkateswara — Blue Arch',
    category: 'Vishnu',
    price: null,
    image_url: '/paintings/venkateswara-blue.webp',
    description:
      'Lord Venkateswara stands under a gold mandapam arch with hanging lamps, draped in flower garlands and adorned in gold-foil jewellery. A red halo and the white namam on a blue face stand out against the deep navy background, with a jewelled gold border completing the composition.',
  },
  {
    id: 'goddess-annapoorani',
    title: 'Goddess Annapoorani',
    category: 'Goddesses',
    price: null,
    image_url: '/paintings/annapoorani.webp',
    description:
      'Annapoorani, the goddess of food and nourishment, is shown seated with a ladle and a vessel of rice, a symbol of sustenance and generosity. Her crown, jewellery and the large gold-relief seat are worked in raised gold foil with green and red stones, within an arched gold frame. A fitting painting for a kitchen, dining space or puja room.',
  },
  {
    id: 'goddess-lakshmi-gold-relief',
    title: 'Goddess Lakshmi — Gold Relief',
    category: 'Goddesses',
    price: null,
    image_url: '/paintings/lakshmi-gold-relief.webp',
    description:
      'Lakshmi is seated on a pink lotus in a richly embossed composition, with sculpted gold scrollwork, swans and jewel-like detailing around her. The intricate raised work gives the painting depth and a shimmering, three-dimensional presence.',
  },
  {
    id: 'lord-satyanarayana-swamy-banana-grove',
    title: 'Lord Satyanarayana Swamy — Banana Grove',
    category: 'Vishnu',
    price: null,
    image_url: '/paintings/satyanarayana-banana-grove.webp',
    description:
      'Satyanarayana Swamy, the form of Vishnu invoked in the Satyanarayana Puja, stands holding the chakra and conch with a hand raised in blessing, between banana plants heavy with fruit. Devotees sit in prayer beside a kalasha on a lotus. Gold-foil arches, intricate relief and jewelled borders frame the scene — a popular choice for auspicious occasions and housewarmings.',
  },
  {
    id: 'lord-satyanarayana-swamy',
    title: 'Lord Satyanarayana Swamy',
    category: 'Vishnu',
    price: null,
    image_url: '/paintings/satyanarayana-classic.webp',
    description:
      'Lord Satyanarayana Swamy stands on a pink lotus before a kalasha, with devotees praying to either side and banana trees behind. The blue-skinned deity is richly garlanded and adorned, set in a gold-foil arch with jewelled red borders on a deep blue ground.',
  },
  {
    id: 'tree-of-life-peacocks',
    title: 'Tree of Life with Peacocks',
    category: 'Decorative',
    price: null,
    image_url: '/paintings/tree-of-life-peacocks.webp',
    description:
      'A tree of life alive with birds, flowers and a pair of peacocks, rendered in sculpted, colourful relief and enclosed in a floral border. A vibrant decorative piece that brings colour and a sense of abundance to living rooms and entrance walls.',
  },
];
