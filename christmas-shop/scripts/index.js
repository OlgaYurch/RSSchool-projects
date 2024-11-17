import giftsList from "./giftslist.js";
import { createCards } from './cardscreate.js';
import { burger } from "./burger.js";


const orderCardsHome = [1, 15, 3, 27];
createCards(giftsList, orderCardsHome);


burger();