// PHOTOS. Real photographs from Unsplash, free under the Unsplash License.
// To change one, save your photo with the same name in public/images and update its details here.
// alt     describes the photo for people who cannot see it
// credit  the photographer        link  where the photo came from
const unsplash = (id) => `https://unsplash.com/photos/${id}`

export const images = {
  hero: { alt: 'Students on the lawn beside a red-brick building at Dhaka University at dusk', credit: 'Shaikh Ahmed', link: unsplash('Zxx8wDTgia4') },
  'article-1': { alt: 'Two students looking at a phone together in a lecture hall', credit: 'Vitaly Gariev', link: unsplash('jIZnT7iqars') },
  'article-2': { alt: 'The National Parliament House in Dhaka seen across its lake', credit: 'Mr Catographer', link: unsplash('tFALimupbQY') },
  'about-research': { alt: 'A man walks past a wall painted with murals and the Bangladesh flag in Dhaka', credit: 'Khalid Bin Siraj', link: unsplash('d5hcnR3VEvU') },
  methodology: { alt: 'An open notebook filled with handwritten study notes', credit: 'Yen Vu', link: unsplash('3NXtW3eXI2k') },
  findings: { alt: 'Students talking around a desk in a lecture hall', credit: 'Vitaly Gariev', link: unsplash('TB5HpfJf7mA') },
  references: { alt: 'A reader taking a book from a full shelf', credit: 'Becca Tapert', link: unsplash('GnY_mW1Q6Xc') },
  'about-author': { alt: 'Red-brick buildings among trees on the Dhaka University campus', credit: 'Najmul Huda', link: unsplash('7RM8c3Ik4Xc') },
  'theme-digital-religion': { alt: 'A hand holding a phone that shows the Facebook login page', credit: 'Solen Feyissa', link: unsplash('iurEAyYyU_c') },
  'theme-religious-tolerance': { alt: 'An old red-brick temple in Pirgacha, Rangpur', credit: 'Kazal Mahmood', link: unsplash('UwvjtHLJdM0') },
  'theme-religious-misinformation': { alt: 'A phone open on a Facebook page beside a laptop', credit: 'Timothy Hales Bennett', link: unsplash('OwvRB-M3GwE') },
  'theme-interfaith-relationships': { alt: 'Two friends laughing at something on a phone', credit: 'Karthik Balakrishnan', link: unsplash('Y4zNMW3pQAs') },
  'theme-religious-freedom': { alt: 'Brick arches inside a mosque in Bangladesh', credit: 'Nishaan Ahmed', link: unsplash('zb3hyhbEP6o') },
  'theme-religious-coexistence': { alt: 'A crowded street in Dhaka seen from above', credit: 'Niloy Biswas', link: unsplash('qIUb3VNmxjI') },
}
