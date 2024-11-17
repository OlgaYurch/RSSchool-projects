import giftsList from "./giftslist.js";
import { createCards } from './cardscreate.js';
import { burger } from "./burger.js";


const orderCardsGifts = [1, 13, 0, 2, 12, 26, 14, 25, 15, 3, 24, 27];
createCards(giftsList, orderCardsGifts);


burger();