/* ============================================================
   HATCH KITCHEN — School Hot Lunch menu (from "Rotating Hot Lunch Schedule")
   Each week = 4 days (Mon-Thu) x 3 options { name, desc }.
   JANUARY: the 3-week trial, keyed by Monday date.
   ROTATION: 4-week rotation used after the trial, starting at ROTATION_START
   (Week 1 repeats after Week 4). Edit here to change the menu.
   ============================================================ */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HotLunchMenu = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  return {
    JANUARY: {
 "2027-01-04": [
  [
   {
    "name": "Seared Salmon and rice bowl (GF)",
    "desc": "Fresh veggies, ranch sauce"
   },
   {
    "name": "Cheesy quesadilla",
    "desc": "Fresh veggies, ranch sauce"
   },
   {
    "name": "Pesto pasta",
    "desc": "Fresh veggies, ranch sauce"
   }
  ],
  [
   {
    "name": "Pasta Bolognese",
    "desc": ""
   },
   {
    "name": "Chicken caesar salad with house croutons and house caesar dressing",
    "desc": ""
   },
   {
    "name": "Ground taco beef over rice and beans",
    "desc": ""
   }
  ],
  [
   {
    "name": "Steak and rice bowl",
    "desc": ""
   },
   {
    "name": "Chicken fajita burrito",
    "desc": "Fresh veggies, ranch sauce"
   },
   {
    "name": "Rotini pasta with shredded chicken and sauteed veggie mix",
    "desc": ""
   }
  ],
  [
   {
    "name": "BBQ chicken wrap",
    "desc": "Fresh fruit cup, ranch sauce"
   },
   {
    "name": "Hamburger with tater tots",
    "desc": ""
   },
   {
    "name": "Chicken nuggets & tater tots",
    "desc": ""
   }
  ]
 ],
 "2027-01-11": [
  [
   {
    "name": "Teriyaki Salmon and rice bowl",
    "desc": "Fresh veggies with ranch sauce"
   },
   {
    "name": "Cheesy quesadilla",
    "desc": "Fresh veggies with ranch sauce"
   },
   {
    "name": "Pesto pasta",
    "desc": "Fresh veggies with ranch sauce"
   }
  ],
  [
   {
    "name": "Pasta with meatballs",
    "desc": ""
   },
   {
    "name": "Chicken caesar salad with house croutons and house caesar dressing",
    "desc": ""
   },
   {
    "name": "Chicken nuggets & tater tots",
    "desc": ""
   }
  ],
  [
   {
    "name": "BBQ chicken and rice bowl",
    "desc": ""
   },
   {
    "name": "Chicken sausage patties",
    "desc": "Potato wedges, sautéed veggie mix"
   },
   {
    "name": "Hamburger with tater tots",
    "desc": ""
   }
  ],
  [
   {
    "name": "Seared Salmon and rice bowl",
    "desc": ""
   },
   {
    "name": "Hamburger with tater tots",
    "desc": "Lettuce, tomato, pickle, ketchup"
   },
   {
    "name": "Steak and rice bowl",
    "desc": ""
   }
  ]
 ],
 "2027-01-18": [
  [
   {
    "name": "Seared Salmon and rice bowl",
    "desc": "Fresh veggies with ranch sauce"
   },
   {
    "name": "Cheesy quesadilla",
    "desc": "Fresh veggies with ranch sauce"
   },
   {
    "name": "Pesto pasta",
    "desc": "Fresh veggies with ranch sauce"
   }
  ],
  [
   {
    "name": "Rotini pasta with shredded chicken and sauteed veggie mix",
    "desc": ""
   },
   {
    "name": "Chicken caesar salad with house croutons and house caesar dressing",
    "desc": ""
   },
   {
    "name": "Chicken sausage patties",
    "desc": "Potato wedges, sautéed veggie mix"
   }
  ],
  [
   {
    "name": "Teriyaki chicken and rice bowl",
    "desc": "Side chop salad with ranch"
   },
   {
    "name": "Chicken fajita burrito",
    "desc": "Side chop salad with ranch"
   },
   {
    "name": "Ground taco beef over rice and beans",
    "desc": "Side chop salad with ranch"
   }
  ],
  [
   {
    "name": "Hamburger with tater tots",
    "desc": "Fresh fruit cup, ranch sauce"
   },
   {
    "name": "Chicken nuggets & tater tots",
    "desc": "Fresh fruit cup, ranch sauce"
   },
   {
    "name": "Pasta Bolognese",
    "desc": "Fresh fruit cup, ranch sauce"
   }
  ]
 ]
},
    ROTATION_START: '2027-02-01',
    ROTATION: [
 [
  [
   {
    "name": "Pasta with olive oil",
    "desc": "Fresh fruit cup"
   },
   {
    "name": "Tuna Sandwich",
    "desc": "Fresh fruit cup with ranch"
   },
   {
    "name": "Beans, rice and \"cheese\" burrito",
    "desc": "Fresh fruit cup with ranch"
   }
  ],
  [
   {
    "name": "Rotini pasta with shredded chicken, sauteed veggie mix",
    "desc": ""
   },
   {
    "name": "Chicken sausage sticks",
    "desc": "Potato wedges, sautéed veggie mix"
   },
   {
    "name": "Teriyaki chicken and rice bowl with sauteed veggie mix",
    "desc": ""
   }
  ],
  [
   {
    "name": "BBQ chicken wrap",
    "desc": "Fresh fruit cup with ranch"
   },
   {
    "name": "Chicken caesar salad with house croutons and house caesar dressing",
    "desc": ""
   },
   {
    "name": "BBQ chicken sandwich",
    "desc": "Fresh fruit cup with ranch"
   }
  ],
  [
   {
    "name": "Teriyaki Salmon and rice bowl",
    "desc": "Lettuce, tomatoes and ranch"
   },
   {
    "name": "Chicken shawarma bowl",
    "desc": "Side chop salad with ranch"
   },
   {
    "name": "Ground taco beef over rice and beans",
    "desc": "Side chop salad with ranch"
   }
  ]
 ],
 [
  [
   {
    "name": "Pesto pasta",
    "desc": "Fresh veggies with ranch sauce"
   },
   {
    "name": "Cheesy quesadilla",
    "desc": "Fresh veggies with ranch sauce"
   },
   {
    "name": "Egg omelette in pita",
    "desc": "Fresh veggies with ranch sauce"
   }
  ],
  [
   {
    "name": "Chicken nuggets",
    "desc": "Tater tots,, Fresh veggies with ranch sauce"
   },
   {
    "name": "Chicken fajita burrito",
    "desc": "Fresh veggies with ranch sauce"
   },
   {
    "name": "Hamburger with tater tots",
    "desc": "Lettuce, tomato, pickle, ketchup"
   }
  ],
  [
   {
    "name": "Rotini pasta Bolognese",
    "desc": "Fresh fruit cup with ranch"
   },
   {
    "name": "Rotini pasta with chicken sausage",
    "desc": "Fresh fruit cup with ranch"
   },
   {
    "name": "Rotini pasta with shredded chicken",
    "desc": "Fresh fruit cup with ranch"
   }
  ],
  [
   {
    "name": "BBQ chicken and rice bowl",
    "desc": "Lettuce, tomatoes and ranch"
   },
   {
    "name": "2 Hard shell beef tacos",
    "desc": "Lettuce, tomatoes and ranch"
   },
   {
    "name": "Seared Salmon and rice bowl",
    "desc": "Side chop salad with ranch"
   }
  ]
 ],
 [
  [
   {
    "name": "Pasta with olive oil",
    "desc": "Fresh fruit cup with ranch"
   },
   {
    "name": "Tuna Sandwich",
    "desc": "Fresh fruit cup with ranch"
   },
   {
    "name": "Beans, rice and cheese burrito",
    "desc": "Fresh fruit cup with ranch"
   }
  ],
  [
   {
    "name": "Chicken nuggets & tater tots",
    "desc": "Fresh veggies with ranch"
   },
   {
    "name": "Asian chicken salad with romaine, cabbage, carrots, crunchy noodles and sesame dressing",
    "desc": ""
   },
   {
    "name": "Chicken fajita burrito",
    "desc": "Fresh veggies with ranch"
   }
  ],
  [
   {
    "name": "Chicken sausage sticks",
    "desc": "Potato wedges and sautéed veggie mix"
   },
   {
    "name": "Rotini pasta with shredded chicken and sauteed veggie mix",
    "desc": ""
   },
   {
    "name": "Hamburger with tater tots",
    "desc": "Lettuce, tomato, pickle, ketchup"
   }
  ],
  [
   {
    "name": "Teriyaki chicken and rice bowl",
    "desc": "Side chop salad with ranch"
   },
   {
    "name": "BBQ chicken and rice bowl",
    "desc": "Side chop salad with ranch"
   },
   {
    "name": "Ground taco beef over rice and beans",
    "desc": "Side chop salad with ranch"
   }
  ]
 ],
 [
  [
   {
    "name": "Egg omelette in pita",
    "desc": "Fresh fruit cup with ranch"
   },
   {
    "name": "Cheesy quesadilla",
    "desc": "Fresh fruit cup with ranch"
   },
   {
    "name": "Black bean, corn, \"cheese\" and rice bowl",
    "desc": "Fresh fruit cup with ranch"
   }
  ],
  [
   {
    "name": "Hamburger with tater tots",
    "desc": "Lettuce, tomato, pickle, ketchup"
   },
   {
    "name": "BBQ chicken wrap",
    "desc": "Fresh fruit cup and ranch"
   },
   {
    "name": "Chicken fajita burrito",
    "desc": "Fresh fruit cup and ranch"
   }
  ],
  [
   {
    "name": "Pasta Bolognese",
    "desc": "Fresh fruit cup with ranch"
   },
   {
    "name": "Rotini pasta with shredded chicken",
    "desc": "Fresh fruit cup with ranch"
   },
   {
    "name": "Pasta with meatballs",
    "desc": "Fresh fruit cup with ranch"
   }
  ],
  [
   {
    "name": "Teriyaki Salmon and rice bowl",
    "desc": "Lettuce, tomatoes and ranch"
   },
   {
    "name": "Teriyaki chicken and rice bowl",
    "desc": "Side chop salad with ranch"
   },
   {
    "name": "Chicken shawarma and rice bowl",
    "desc": "Side chop salad with ranch"
   }
  ]
 ]
]
  };
});
