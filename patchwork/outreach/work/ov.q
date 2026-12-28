[out:json][timeout:120];
(
 area["name"="Salt Lake City"]["admin_level"="8"];
 area["name"="West Jordan"]["boundary"="administrative"]["admin_level"="8"];
)->.a;
(
 nwr(area.a)["website"]["shop"];
 nwr(area.a)["website"]["craft"];
 nwr(area.a)["contact:website"]["shop"];
 nwr(area.a)["contact:website"]["craft"];
 nwr(area.a)["website"]["office"="contractor"];
);
out tags center;
