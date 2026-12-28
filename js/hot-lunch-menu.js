// School hot lunch menu (PRESSMAN pilot, January 2027).
// Shared by hot-lunch.html (ordering) and dashboard.html (label export).
// Source: JANUARY_HOT_LUNCH_PILOT_SCHEUDLE_UPDATED.xlsx (client update 12/22; Caesar salad added 12/26).
// Week cutoffs are added in hot-lunch.html; the server re-checks dates and prices in api/_hot-lunch.js.
// After editing, bump ?v= on both <script src="js/hot-lunch-menu.js?v=..."> tags.
window.HOT_LUNCH_MENU = [
  {
    label: 'Week 1',
    dates: 'Jan 4 – Jan 7, 2027',
    startDate: '2027-01-04',
    days: [
      {
        day: 'Mon · Jan 4',
        options: [
          { name: 'Seared salmon bites and rice bowl (GF)', desc: 'Seared salmon over white rice with fresh veggies and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image13.jpg' },
          { name: 'Cheesy quesadilla', desc: 'Cheese quesadilla with fresh veggies and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image25.jpg' },
          { name: 'Beans, rice and cheese burrito', desc: 'A flour tortilla filled with black beans, rice, and cheese, with fresh veggies and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image17.jpg' },
        ]
      },
      {
        day: 'Tue · Jan 5',
        options: [
          { name: 'Pasta with beef bolognese', desc: 'Rotini with beef Bolognese sauce, with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image2.jpg' },
          { name: 'BBQ chicken wrap', desc: 'BBQ chicken in a flour tortilla with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image5.jpg' },
          { name: 'Chicken Caesar salad with croutons', desc: 'Shredded chicken breast, romaine lettuce, house croutons, house Caesar dressing, fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/caesar.jpg' },
        ]
      },
      {
        day: 'Wed · Jan 6',
        options: [
          { name: 'Chicken nuggets and tater tots', desc: 'Golden chicken nuggets and tater tots with fresh veggies and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image7.jpg' },
          { name: 'Steak and rice bowl (GF)', desc: 'Grilled steak, black beans, and grilled onions over white rice, with fresh veggies and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image23.jpg' },
          { name: 'Chicken fajita burrito', desc: 'Chicken fajita burrito with fresh veggies and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image3.jpg' },
        ]
      },
      {
        day: 'Thu · Jan 7',
        options: [
          { name: 'Hamburger with tater tots', desc: 'Beef hamburger and tater tots with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: 'GF option no bun', img: 'images/hot-lunch/jan27/image1.jpg' },
          { name: 'Pasta with meatballs', desc: 'Rotini and meatballs in marinara, with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image16.jpg' },
          { name: 'Chicken sausage sticks (GF)', desc: 'Chicken sausage sticks with potato wedges, fresh fruit, and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image8.jpg' },
        ]
      },
    ]
  },
  {
    label: 'Week 2',
    dates: 'Jan 11 – Jan 14, 2027',
    startDate: '2027-01-11',
    days: [
      {
        day: 'Mon · Jan 11',
        options: [
          { name: 'Seared salmon bites and rice bowl (GF)', desc: 'Seared salmon bites over white rice with fresh veggies and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image13.jpg' },
          { name: 'Cheesy quesadilla', desc: 'Cheese quesadilla with fresh veggies and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image25.jpg' },
          { name: 'Beans, rice and cheese burrito', desc: 'A flour tortilla filled with black beans, rice, and cheese, with fresh veggies and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image17.jpg' },
        ]
      },
      {
        day: 'Tue · Jan 12',
        options: [
          { name: 'Rotini pasta with shredded chicken', desc: 'Rotini with shredded chicken, fresh fruit, and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image19.jpg' },
          { name: 'BBQ chicken and rice bowl (GF)', desc: 'BBQ chicken and black beans over white rice, with fresh fruit and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image10.jpg' },
          { name: 'Hamburger with tater tots', desc: 'Beef hamburger and tater tots with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: 'GF option no bun', img: 'images/hot-lunch/jan27/image1.jpg' },
        ]
      },
      {
        day: 'Wed · Jan 13',
        options: [
          { name: 'Pasta with meatballs', desc: 'Rotini and meatballs in marinara, with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image16.jpg' },
          { name: 'Chicken sausage sticks (GF)', desc: 'Chicken sausage sticks with potato wedges, fresh fruit, and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image8.jpg' },
          { name: 'Seared salmon bites and rice bowl (GF)', desc: 'Seared salmon bites over white rice with fresh fruit and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image11.jpg' },
        ]
      },
      {
        day: 'Thu · Jan 14',
        options: [
          { name: 'Chicken nuggets and tater tots', desc: 'Golden chicken nuggets and tater tots with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image15.jpg' },
          { name: 'Steak and rice bowl (GF)', desc: 'Grilled steak, black beans, and grilled onions over white rice, with fresh fruit and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image14.jpg' },
          { name: 'Chicken Caesar salad with croutons', desc: 'Shredded chicken breast, romaine lettuce, house croutons, house Caesar dressing, fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/caesar.jpg' },
        ]
      },
    ]
  },
  {
    label: 'Week 3',
    dates: 'Jan 18 – Jan 21, 2027',
    startDate: '2027-01-18',
    days: [
      {
        day: 'Mon · Jan 18',
        options: [
          { name: 'Seared salmon bites and rice bowl (GF)', desc: 'Seared salmon bites over white rice with fresh veggies and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image13.jpg' },
          { name: 'Cheesy quesadilla', desc: 'Cheese quesadilla with fresh veggies and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image25.jpg' },
          { name: 'Beans, rice and cheese burrito', desc: 'A flour tortilla filled with black beans, rice, and cheese, with fresh veggies and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image17.jpg' },
        ]
      },
      {
        day: 'Tue · Jan 19',
        options: [
          { name: 'Hamburger with tater tots', desc: 'Beef hamburger and tater tots with chopped salad and ranch.', free: 'DF,SF,NF,EF', gf: 'GF option no bun', img: 'images/hot-lunch/jan27/image21.jpg' },
          { name: 'Chicken fajita burrito', desc: 'Chicken fajita burrito with chopped salad and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image22.jpg' },
          { name: 'Seared salmon bites and rice bowl (GF)', desc: 'Seared salmon bites over white rice with chopped salad and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image12.jpg' },
        ]
      },
      {
        day: 'Wed · Jan 20',
        options: [
          { name: 'Pasta with beef bolognese', desc: 'Rotini with beef Bolognese sauce, fresh fruit, and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image24.jpg' },
          { name: 'BBQ chicken and rice bowl (GF)', desc: 'BBQ chicken and black beans over white rice, with fresh fruit and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image10.jpg' },
          { name: 'Chicken sausage sticks (GF)', desc: 'Chicken sausage sticks with potato wedges, fresh fruit, and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image8.jpg' },
        ]
      },
      {
        day: 'Thu · Jan 21',
        options: [
          { name: 'Chicken nuggets and tater tots', desc: 'Golden chicken nuggets and tater tots with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image15.jpg' },
          { name: 'Rotini pasta with shredded chicken', desc: 'Rotini with shredded chicken, fresh fruit, and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image19.jpg' },
          { name: 'Steak and rice bowl (GF)', desc: 'Grilled steak, black beans, and grilled onions over white rice, with fresh fruit and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image14.jpg' },
        ]
      },
    ]
  },
  {
    label: 'Week 4 (Trial Ends Jan 28)',
    dates: 'Jan 25 – Jan 28, 2027',
    startDate: '2027-01-25',
    days: [
      {
        day: 'Mon · Jan 25',
        options: [
          { name: 'Seared salmon and rice bowl (GF)', desc: 'Seared salmon over white rice with chopped salad and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image27.jpg' },
          { name: 'Cheesy quesadilla', desc: 'Cheese quesadilla with chopped salad and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image6.jpg' },
          { name: 'Beans, rice and cheese burrito', desc: 'A flour tortilla filled with black beans, rice, and cheese, with chopped salad and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image18.jpg' },
        ]
      },
      {
        day: 'Tue · Jan 26',
        options: [
          { name: 'Pasta with meatballs', desc: 'Rotini and meatballs in marinara, with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image16.jpg' },
          { name: 'BBQ chicken wrap', desc: 'BBQ chicken in a flour tortilla with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image5.jpg' },
          { name: 'Seared salmon and rice bowl (GF)', desc: 'Seared salmon over white rice with fresh fruit and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image11.jpg' },
        ]
      },
      {
        day: 'Wed · Jan 27',
        options: [
          { name: 'Hamburger with tater tots', desc: 'Beef hamburger and tater tots with chopped salad and ranch.', free: 'DF,SF,NF,EF', gf: 'GF option no bun', img: 'images/hot-lunch/jan27/image21.jpg' },
          { name: 'Chicken Caesar salad with croutons', desc: 'Shredded chicken breast, romaine lettuce, house croutons, house Caesar dressing, fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/caesar.jpg' },
          { name: 'BBQ chicken and rice bowl (GF)', desc: 'BBQ chicken and black beans over white rice, with chopped salad and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image20.jpg' },
        ]
      },
      {
        day: 'Thu · Jan 28',
        options: [
          { name: 'Pasta with beef bolognese', desc: 'Rotini with beef Bolognese sauce, fresh fruit, and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image24.jpg' },
          { name: 'Chicken fajita burrito', desc: 'Chicken fajita burrito with fresh fruit and ranch.', free: 'DF,SF,NF,EF', gf: '', img: 'images/hot-lunch/jan27/image9.jpg' },
          { name: 'Steak and rice bowl (GF)', desc: 'Grilled steak, black beans, and grilled onions over white rice, with fresh fruit and ranch.', free: 'GF,DF,SF,NF,EF', gf: 'GF', img: 'images/hot-lunch/jan27/image14.jpg' },
        ]
      },
    ]
  },
];
