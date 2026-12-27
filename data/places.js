/* Where each story happens, for the story map (Reading → Map). One line per place: name | latitude | longitude | story ids.
   A story belongs to the place where its main part happens. "space" and "everywhere" have no coordinates and stand beside the map.
   Checked by tools/check-content.js: every story is on the map exactly once. */
EI.places(`
Corning, New York | 42.14 | -77.05 | a2-p1-01
New York | 40.71 | -74.01 | car-07 a2-p1-02 b2-p2-58 b1-p1-26 b1-p1-42 b1-p2-08 a2-p2-15 a2-p3-16 b1-p1-11 b1-p1-17 b1-p2-03 b1-p2-30 a2-p2-32 b2-p1-52 b2-p2-09 b2-p2-48 a2-p1-52 a2-p1-44
Newfoundland, Canada | 49.5 | -57.8 | a2-p1-03 a2-p1-18
New Jersey | 40.49 | -74.44 | a2-p1-04 b2-p1-35 b2-p1-54 b2-p2-32 b1-p2-23 b1-p3-08
Amsterdam | 52.37 | 4.90 | a2-p1-05 b2-p1-07 a2-p2-53
Timbuktu, Mali | 16.77 | -3.01 | a2-p1-06
Cleveland | 41.50 | -81.69 | a2-p1-08
Boston | 42.36 | -71.06 | a2-p1-09 a2-p2-23 b1-p1-16 b1-p2-20 b2-p1-46 b2-p1-63 b2-p2-15 b2-p3-07 b2-p3-10 a2-p3-20 a2-p3-04 b2-p2-14 b2-p1-22
Chicago | 41.88 | -87.63 | a2-p1-10 b2-p1-17 a2-p2-07 b2-p1-32 b2-p1-47 b2-p1-53 b2-p2-28 b2-p3-04 b2-p3-08 a2-p2-10 a2-p1-48
Suffolk, England | 52.2 | 1.3 | a2-p1-11 b2-p1-09 a2-p2-11
Vienna | 48.21 | 16.37 | a2-p1-12 b1-p1-29 b2-p1-12
St. Louis | 38.63 | -90.20 | a2-p1-13 b2-p3-03
Rome | 41.90 | 12.50 | a2-p1-14 a2-p2-01 a2-p2-19
Queensland, Australia | -26.8 | 150.6 | a2-p1-15 a2-p1-19
Switzerland | 46.4 | 6.6 | a2-p1-16 b1-p1-19
Sierra Nevada, Colombia | 11.04 | -73.93 | a2-p1-17
Kenya | -0.5 | 37.6 | a2-p1-20 a2-p2-14 b1-p2-29
Bayeux, France | 49.28 | -0.70 | a2-p1-21
Cambridge, England | 52.21 | 0.12 | a2-p1-22 b1-p2-13
Springfield, Massachusetts | 42.10 | -72.59 | a2-p1-23
Kankan, Guinea | 10.39 | -9.31 | a2-p1-25
Connecticut | 41.76 | -72.68 | a2-p2-37 b2-p2-27
London | 51.51 | -0.13 | a2-p1-30 a2-p1-31 a2-p1-38 a2-p1-43 a2-p1-49 a2-p2-22 a2-p2-24 a2-p2-27 a2-p2-31 a2-p2-34 a2-p3-13 b1-p1-01 b1-p1-03 b1-p1-04 b1-p1-12 b1-p2-06 b1-p2-07 b1-p2-19 b1-p2-26 b2-p1-04 b2-p1-19 b2-p1-24 b2-p1-25 b2-p1-29 b2-p1-41 b2-p1-57 b2-p1-66 b2-p2-01 b2-p2-02 b2-p2-20 b2-p2-43 b2-p2-49 b2-p2-26 b1-p2-36 b1-p2-42 a2-p2-67 b1-p2-49
Paris | 48.86 | 2.35 | car-19 a2-p1-29 a2-p2-13 a2-p2-26 b2-p1-13 b2-p1-60 b2-p1-67 b2-p2-33 b2-p2-39 b2-p2-47 b2-p2-51 b2-p3-01
Mississippi | 32.9 | -90.9 | a2-p1-32
Yokosuka, Japan | 35.28 | 139.67 | a2-p1-33
Neuschwanstein, Bavaria | 47.56 | 10.75 | a2-p1-34
Ötztal Alps | 46.78 | 10.84 | a2-p1-35
Berkeley, California | 37.87 | -122.27 | a2-p1-37 b1-p3-01
Philadelphia | 39.95 | -75.17 | a2-p1-39 b1-p1-39 b1-p2-24 b2-p2-11
Yellowstone | 44.6 | -110.5 | a2-p1-41 b1-p2-11
Osaka, Japan | 34.69 | 135.50 | b2-p1-28 a2-p3-05
Chamonix, France | 45.92 | 6.87 | a2-p1-47
St. Petersburg, Florida | 27.77 | -82.64 | a2-p1-51 b2-p2-38
Mycenae, Greece | 37.73 | 22.76 | b1-p2-04
Stuttgart, Germany | 48.78 | 9.18 | a2-p1-53
Venice | 45.44 | 12.33 | a2-p2-02 b2-p1-21 b2-p1-56
Tokyo | 35.68 | 139.69 | a2-p2-03 a2-p3-01 a2-p3-19 b1-p1-45 b2-p1-20 b2-p3-12
Minnesota | 44.95 | -93.09 | a2-p2-04 a2-p3-09
Istanbul | 41.01 | 28.98 | a2-p2-05
Jobra, Bangladesh | 22.47 | 91.79 | a2-p2-06
Bristol, England | 51.45 | -2.59 | a2-p2-08
Cherokee lands | 34.5 | -84.9 | a2-p2-09
Quecreek, Pennsylvania | 40.1 | -79.1 | a2-p2-12
Tambora, Indonesia | -8.25 | 118.0 | a2-p2-16
Lancashire, England | 53.6 | -2.7 | a2-p2-17
Aberdeen, Scotland | 57.15 | -2.10 | a2-p2-20
South Pole | -78 | -165 | a2-p2-21
Brooklyn, New York | 40.68 | -73.94 | a2-p2-25
Idaho | 46.4 | -116.6 | a2-p2-29
Mora, Sweden | 61.0 | 14.54 | a2-p2-30
Frankfurt, Germany | 50.11 | 8.68 | a2-p2-33
Hollywood | 34.10 | -118.33 | a2-p2-35 b1-p2-16
Kristianstad, Sweden | 56.03 | 14.16 | a2-p2-36
Chennai, India | 13.08 | 80.27 | a2-p2-38
Mumbai, India | 19.08 | 72.88 | a2-p2-39 a2-p3-12 a2-p1-42
Uberaba, Brazil | -19.75 | -47.93 | a2-p2-40
Tuvalu | -8.52 | 179.2 | a2-p2-41
Havana, Cuba | 23.11 | -82.37 | a2-p2-42
Marshall Islands | 7.1 | 171.2 | a2-p2-43
Lima, Peru | -12.05 | -77.04 | a2-p2-44
Harare, Zimbabwe | -17.83 | 31.05 | a2-p2-45
Ténéré, Niger | 17.75 | 10.07 | a2-p2-46
La Paz, Bolivia | -16.5 | -68.13 | a2-p2-47
Samoa | -13.83 | -171.77 | a2-p2-48
Gourga, Burkina Faso | 13.6 | -2.45 | a2-p2-49
Sitka, Alaska | 57.05 | -135.33 | a2-p2-50
La Gomera, Canary Islands | 28.1 | -17.22 | a2-p2-51
Bergen, Norway | 60.39 | 5.32 | a2-p2-52
Monowi, Nebraska | 42.83 | -98.33 | a2-p2-54
Stockholm, Sweden (H-Day) | 59.33 | 18.07 | a2-p2-56
Gävle, Sweden | 60.67 | 17.14 | a2-p2-57
Ansons Bay, Tasmania | -41.05 | 148.27 | a2-p2-58
Dubrovnik, Croatia | 42.64 | 18.11 | a2-p2-59
Florence, Italy | 43.77 | 11.26 | a2-p2-60 b1-p2-51
Glasgow, Scotland | 55.86 | -4.25 | a2-p2-61
Gaithersburg, Maryland | 39.14 | -77.22 | b1-p2-43
Laufenburg, on the Rhine | 47.56 | 8.06 | b1-p2-44
Virginia, USA | 37.54 | -77.44 | b2-p2-54
Hvalsey, Greenland | 60.83 | -45.78 | b2-p2-55
Budapest, Hungary | 47.50 | 19.04 | b1-p2-39
Livermore, California | 37.68 | -121.74 | b1-p2-40
Lake Peigneur, Louisiana | 29.98 | -91.98 | b1-p2-41
Billund, Denmark | 55.73 | 9.12 | b2-p2-53
Lake Lugano, Switzerland | 45.99 | 8.97 | a2-p2-55
Kiruna, Sweden | 67.86 | 20.23 | b1-p2-37
Minneapolis, Minnesota | 44.98 | -93.27 | b1-p2-38
Halifax, England | 53.73 | -1.86 | b1-p2-35
Bogotá, Colombia | 4.71 | -74.07 | b1-p2-31
Asunción, Paraguay | -25.31 | -57.64 | b1-p2-32
Siem Reap, Cambodia | 13.36 | 103.86 | b1-p2-33
La Gloria, Colombia | 10.0 | -74.2 | b1-p2-34
Berlin | 52.52 | 13.40 | a2-p3-02 b1-p1-22 b1-p2-02 b1-p2-10 b2-p1-45 b2-p2-34
Farnborough, England | 51.29 | -0.75 | a2-p3-03
Nagoya, Japan | 35.18 | 136.91 | a2-p3-06 b2-p2-06 b2-p3-05
Manchester, England | 53.48 | -2.24 | a2-p3-07
Western Australia | -31.0 | 118.0 | a2-p3-08 b2-p1-03
Honduras | 15.5 | -87.5 | a2-p3-10
Holzkirchen, Germany | 47.88 | 11.70 | a2-p3-11
Tanzania | -8.3 | 35.6 | a2-p3-15
Milwaukee | 43.04 | -87.91 | a2-p3-17
Portland, Oregon | 45.52 | -122.68 | a2-p3-18
Leiden, Netherlands | 52.16 | 4.49 | b1-p1-02
Weddell Sea | -69 | -51 | b1-p1-05
San Francisco | 37.77 | -122.42 | b1-p1-06 b1-p2-22 b1-p3-05 b2-p2-60
Isle of Lewis, Scotland | 58.2 | -7.0 | b1-p1-07
Edinburgh | 55.95 | -3.19 | b1-p1-08
Moscow | 55.76 | 37.62 | b1-p1-09 b1-p1-32
Saint-Malo, France | 48.65 | -2.03 | b1-p1-13
Antikythera, Greece | 35.87 | 23.31 | b1-p1-14
Kangchenjunga | 27.70 | 88.15 | b1-p1-15
Cottingley, England | 53.83 | -1.82 | b1-p1-18
Memphis, Tennessee | 35.15 | -90.05 | b1-p1-20
Reno, Nevada | 39.53 | -119.81 | b1-p1-21
Cullinan, South Africa | -25.67 | 28.52 | b1-p1-23
Wellington, New Zealand | -41.29 | 174.78 | b1-p1-24
Jarrow, England | 54.98 | -1.49 | b1-p1-25
Oxford, England | 51.75 | -1.26 | b1-p1-27
Tuscumbia, Alabama | 34.73 | -87.70 | b1-p1-28
Texas | 30.67 | -96.37 | b1-p1-30
Dallas, Texas | 32.78 | -96.80 | a2-p1-54
Balmoral, Scotland | 57.04 | -3.23 | a2-p1-45
Kinokawa, Japan | 34.21 | 135.31 | a2-p2-62
Perth, Australia | -31.95 | 115.86 | b1-p2-46
Dulwich, London | 51.45 | -0.07 | b1-p2-45
Yonkers, New York | 40.93 | -73.90 | a2-p1-46
Lake District, England | 54.4 | -3.0 | b1-p1-31
Atlantic Ocean | 49 | -35 | b1-p1-33 b2-p1-49
Chillicothe, Missouri | 39.8 | -93.55 | b1-p1-34
Rugby, England | 52.37 | -1.26 | b1-p1-35
Lake Wolfgang, Austria | 47.75 | 13.35 | b1-p1-36
Leicester, England | 52.64 | -1.13 | b1-p1-37 b2-p1-44
Clermont-Ferrand, France | 45.78 | 3.08 | b1-p1-38
Dover, Delaware | 39.16 | -75.52 | b1-p1-40
Greenland | 66 | -50 | b1-p1-41
Salzburg, Austria | 47.80 | 13.04 | b1-p1-43 b1-p1-44
Troy, Ohio | 40.04 | -84.20 | b1-p1-46
Pueblo, Colorado | 38.25 | -104.61 | b1-p1-47
Monaco | 43.74 | 7.42 | b1-p1-48
Sydney, Australia | -33.87 | 151.21 | b1-p1-49 b1-p2-18 b1-p2-47
Aneyoshi, Japan | 39.53 | 142.04 | b2-p2-59
Berkeley, California | 37.87 | -122.27 | b2-p2-61
Parkes, Australia | -33.00 | 148.26 | b2-p2-57
Richmond, California | 37.93 | -122.35 | b2-p2-56
Seattle | 47.61 | -122.33 | b1-p1-50
New Orleans | 29.95 | -90.07 | b1-p1-51
Lascaux, France | 45.05 | 1.17 | b1-p2-05
Labrador, Canada | 54 | -58.5 | b1-p2-09
Detroit | 42.33 | -83.05 | car-06 car-18 car-20 b1-p2-12 b2-p2-37
Caucasus mountains | 43.4 | 40.4 | b1-p2-14
Riace, Italy | 38.42 | 16.48 | b1-p2-15
Melbourne, Australia | -37.81 | 144.96 | b1-p2-17
Jericho, Vermont | 44.50 | -72.99 | b1-p2-21
Trafalgar, Spain | 36.18 | -6.03 | b1-p2-25
Christchurch, New Zealand | -43.53 | 172.64 | b1-p2-27
Ashington, England | 55.18 | -1.57 | b1-p2-28
Schenectady, New York | 42.81 | -73.94 | b1-p3-02
Pittsburgh | 40.44 | -80.00 | b1-p3-04 b2-p2-07 b2-p2-46
Tacoma, Washington | 47.27 | -122.55 | b1-p3-06
Hawaii | 20.8 | -156.8 | b1-p3-07 b2-p2-45
Kourou, French Guiana | 5.16 | -52.65 | b1-p3-09
Akron, Ohio | 41.08 | -81.52 | b1-p3-10
Tenerife, Spain | 28.29 | -16.63 | b1-p3-11
Pasadena, California | 34.15 | -118.14 | b1-p3-12
Ottawa, Canada | 45.42 | -75.70 | b1-p3-13
Montreal, Canada | 45.50 | -73.57 | b1-p3-14
Edwards, California | 34.9 | -117.9 | b1-p3-15
Manila, Philippines | 14.60 | 120.98 | b1-p3-16 b2-p2-52
Atlanta | 33.75 | -84.39 | b1-p3-17
Kobe, Japan | 34.69 | 135.20 | b1-p3-20 b2-p2-63
Winchester, England | 51.06 | -1.31 | b2-p1-02
Dubrovnik, Croatia | 42.65 | 18.09 | b2-p1-05
Lake Nyos, Cameroon | 6.44 | 10.30 | b2-p1-06
Pisa, Italy | 43.72 | 10.40 | b2-p1-08
Cavendish, Vermont | 43.38 | -72.60 | b2-p1-10
Warsaw, Poland | 52.23 | 21.01 | b2-p1-11
Dawson City, Canada | 64.06 | -139.43 | b1-p1-52
Aberystwyth, Wales | 52.42 | -4.08 | b2-p1-58
Oyster Bay, New York | 40.87 | -73.53 | b2-p1-55
Codfish Island, New Zealand | -46.77 | 167.63 | b2-p2-62
Djenné, Mali | 13.91 | -4.56 | b2-p2-64
Arles, France | 43.68 | 4.63 | b2-p3-13
Saratoga Springs, New York | 43.08 | -73.78 | a2-p2-63
Gimli, Canada | 50.63 | -96.99 | b2-p1-14
Halifax, Canada | 44.65 | -63.57 | b2-p1-15
Hanoi, Vietnam | 21.03 | 105.85 | b2-p1-16
Tunguska, Siberia | 60.9 | 101.9 | b2-p1-18
Toronto, Canada | 43.65 | -79.38 | b2-p1-23
Panama | 9.1 | -79.7 | b2-p1-26
Sopron, Hungary | 47.68 | 16.59 | b2-p1-27
Washington, D.C. | 38.91 | -77.04 | b2-p1-30 b2-p1-36 b2-p1-42 b2-p2-31 a2-p1-36
Galápagos Islands | -0.6 | -90.6 | b2-p1-31
Dayton, Ohio | 39.76 | -84.19 | b2-p1-33
Eyam, England | 53.28 | -1.67 | b2-p1-34
Peshawar, Pakistan | 34.01 | 71.58 | b2-p1-37
Zeeland, Netherlands | 51.5 | 3.85 | b2-p1-38
Strasbourg, France | 48.57 | 7.75 | b2-p1-39
Quebec, Canada | 46.75 | -71.29 | b2-p1-40
Cape Canaveral, Florida | 28.4 | -80.6 | b2-p1-43 b2-p2-10
Zimbabwe | -17.8 | 31.05 | b2-p1-48
Atacama, Chile | -27.16 | -70.5 | b2-p1-50
Easter Island | -27.12 | -109.35 | b2-p1-51
Agincourt, France | 50.46 | 2.14 | b2-p1-59
Albany, New York | 42.65 | -73.75 | b2-p1-61
Michigan | 42.28 | -83.74 | b2-p1-62 b2-p1-64
Liverpool, England | 53.41 | -2.98 | b2-p1-65 a2-p1-27
Brussels, Belgium | 50.85 | 4.35 | b2-p1-68
Angkor, Cambodia | 13.41 | 103.87 | b2-p1-69
Guntur, India | 16.31 | 80.44 | b2-p2-03
Birr, Ireland | 53.09 | -7.91 | b2-p2-04
Japan | 36.5 | 138.5 | b2-p2-05
Plymouth, England | 50.38 | -4.14 | b2-p2-08
Alexandria, Egypt | 31.20 | 29.92 | b2-p2-12
Wilmington, Delaware | 39.75 | -75.55 | b2-p2-13
Baltimore | 39.29 | -76.61 | b2-p2-16
Heimaey, Iceland | 63.44 | -20.27 | b2-p2-17
Peoria, Illinois | 40.69 | -89.59 | b2-p2-18
Normandy, France | 48.9 | 0.3 | b2-p2-19
Rochester, New York | 43.16 | -77.61 | b2-p2-21
Piltdown, England | 50.98 | 0.05 | b2-p2-22
Svalbard, Norway | 78.24 | 15.5 | b2-p2-23
Dundee, Scotland | 56.46 | -2.97 | b2-p2-24
Munich, Germany | 48.14 | 11.58 | b2-p2-25
Barcelona | 41.39 | 2.17 | b2-p2-30
Aberfan, Wales | 51.70 | -3.34 | b2-p2-35
Point Pleasant, West Virginia | 38.84 | -82.14 | b2-p2-36
Gloucester, England | 51.86 | -2.24 | b2-p2-40
Graz, Austria | 47.07 | 15.44 | b2-p2-41 b2-p2-50
Cincinnati, Ohio | 39.10 | -84.51 | b2-p2-42
Seoul, South Korea | 37.57 | 126.98 | b2-p2-44 b2-p3-09
Kansas City | 39.10 | -94.58 | b2-p3-02
Statue of Liberty, New York | 40.55 | -74.12 | b2-p3-06
New Mexico | 33.68 | -106.48 | b2-p3-11
Leipzig, Germany | 51.34 | 12.37 | b2-p3-15
Cologne, Germany | 50.94 | 6.95 | a2-p1-50
Battle Creek, Michigan | 42.32 | -85.18 | a2-p1-28
space | | | a2-p1-07 a2-p1-24 a2-p1-26 a2-p1-40 a2-p2-18 a2-p2-28 b1-p1-10 b1-p2-01 b2-p1-01 b2-p2-29
everywhere | | | car-03 car-04 car-05 car-09 car-10 car-11 car-12 car-13 car-14 car-15 car-16 car-17 a2-p3-14 b1-p3-03 b1-p3-18 b1-p3-19 b2-p3-14
Malmesbury, England | 51.58 | -2.10 | a2-p2-64
Treigny, France | 47.58 | 3.16 | a2-p2-65
Modena, Italy | 44.65 | 10.93 | a2-p2-66
Hemingstone, England | 52.14 | 1.13 | a2-p2-68
Autun, France | 46.95 | 4.30 | b1-p2-48
Woolpit, England | 52.22 | 0.89 | b1-p2-50
Long Thanh, Vietnam | 10.79 | 106.95 | car-01 car-02
New Albany, Indiana | 38.29 | -85.82 | car-08
`);
