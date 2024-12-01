import giftsList from "./giftslist.js";
import { createCards } from './cardscreate.js';
import { burger } from "./burger.js";
import { modal } from "./modal.js";
import { scrollPage } from "./scrollup.js";


createCards(giftsList, 12);

burger();

modal();

scrollPage();