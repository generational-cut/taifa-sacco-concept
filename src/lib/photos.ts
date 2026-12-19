// Wikimedia Commons photos used on the site, with credits for the footer.
// Checked for rule 6: no identifiable people (the tea photo is cropped to the leaves).

const thumb = (path: string, width: number) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${width}px-${path.split('/').pop()}`

export type Photo = {
  src: string
  srcSet: string
  credit: string
  license: string
  page: string
}

function photo(path: string, credit: string, license: string, widths = [960, 1280]): Photo {
  return {
    src: thumb(path, widths[0]),
    srcSet: widths.map((w) => `${thumb(path, w)} ${w}w`).join(', '),
    credit,
    license,
    page: `https://commons.wikimedia.org/wiki/File:${path.split('/').pop()}`,
  }
}

export const photos = {
  mountKenya: photo('7/7c/Mount_Kenya.jpg', 'Mount Kenya by Håkon Dahlmo', 'CC BY 2.5', [960, 1280, 1920]),
  nyeriFarmland: photo('5/59/Nyeri%2C_Kenya_-_51936394609.jpg', 'Nyeri countryside by Ninara', 'CC BY 2.0'),
  teaKaratina: photo('6/6d/Tea_picking_in_karatina_nyeri_county.jpg', 'Tea, Karatina by Kennedy Njuguna', 'CC BY-SA 4.0'),
  produceStall: photo('2/27/Fruits_and_Vegetable_for_Sale.jpg', 'Produce stall by Cmwaura', 'CC BY-SA 4.0'),
  bishopGatimu: photo('5/5f/Bishop_Gatimu_Girls_-_signage.jpg', 'Bishop Gatimu Ngandu Girls by Queen Asali', 'CC BY-SA 4.0'),
} satisfies Record<string, Photo>
