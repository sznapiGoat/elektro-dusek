import type { StaticImageData } from 'next/image';

/*
 * Imports point at public/images/web/ — the processed set. The untouched
 * originals stay in public/images/ so the client can reprocess them if a
 * better source turns up. See scripts/prepare-images.mjs.
 */
import panel from '@/../public/images/web/481087894_635084342246509_8602437762624080878_n.jpg';
import utility from '@/../public/images/web/43052466_324567898092710_6074030586379370496_n.jpg';
import hallway from '@/../public/images/web/43080762_324567131426120_6899764548983586816_n.jpg';
import bathroom from '@/../public/images/web/43116942_324567284759438_5689361104757587968_n.jpg';
import livingRoom from '@/../public/images/web/43117121_324568061426027_4653107529138569216_n.jpg';
import coveLight from '@/../public/images/web/43148661_324568394759327_805681666537291776_n.jpg';
import technicalRoom from '@/../public/images/web/43156141_324567661426067_6265039949674840064_n.jpg';
import openPlan from '@/../public/images/web/43195749_324568031426030_5371354652350611456_n.jpg';
import bedroom from '@/../public/images/web/43199601_324568301426003_8150270983320633344_n.jpg';

/**
 * All imagery is the client's own project photography — no stock.
 *
 * The "HUAWEI Mate 9 / LEICA DUAL CAMERA" watermark has been cropped off
 * every shot that carried it (bottom ~10%).
 *
 * NOT included: the van photo (428502329_…). A black diagonal artefact runs
 * across its top-right corner and overlaps the DUŠEK ELEKTRO livery
 * vertically, so no crop removes the artefact without also cutting the logo.
 * The original is still in public/images/ — it needs a reshoot, not a fix.
 */
export const images = {
  panel,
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
