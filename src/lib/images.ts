import type { StaticImageData } from 'next/image';

import panel from '@/../public/images/481087894_635084342246509_8602437762624080878_n.jpg';
import van from '@/../public/images/428502329_411399657948313_8421262216662359280_n.jpg';
import utility from '@/../public/images/43052466_324567898092710_6074030586379370496_n.jpg';
import hallway from '@/../public/images/43080762_324567131426120_6899764548983586816_n.jpg';
import bathroom from '@/../public/images/43116942_324567284759438_5689361104757587968_n.jpg';
import livingRoom from '@/../public/images/43117121_324568061426027_4653107529138569216_n.jpg';
import coveLight from '@/../public/images/43148661_324568394759327_805681666537291776_n.jpg';
import technicalRoom from '@/../public/images/43156141_324567661426067_6265039949674840064_n.jpg';
import openPlan from '@/../public/images/43195749_324568031426030_5371354652350611456_n.jpg';
import bedroom from '@/../public/images/43199601_324568301426003_8150270983320633344_n.jpg';

/**
 * All imagery on this site is the client's own project photography — no stock.
 *
 * Known quality issues to raise with the client before launch:
 *  - Every image except `panel` carries a burned-in "HUAWEI Mate 9 / LEICA DUAL
 *    CAMERA" camera watermark in the lower-left corner.
 *  - `van` has a black diagonal artefact across the top-right corner.
 * See README.md → "Obrázky k výměně".
 */
export const images = {
  panel,
  van,
  utility,
  hallway,
  bathroom,
  livingRoom,
  coveLight,
  technicalRoom,
  openPlan,
  bedroom,
} satisfies Record<string, StaticImageData>;

export type StaticImageName = keyof typeof images;
