import giftsList from "./giftslist.js";
import { createCards } from './cardscreate.js';
import { burger } from "./burger.js";
import { modal } from "./modal.js";
import { scrollPage } from "./scrollup.js";
import { selectCards } from "./selectcards.js";

createCards(giftsList, 36);

selectCards('All');

burger();

modal();

scrollPage();