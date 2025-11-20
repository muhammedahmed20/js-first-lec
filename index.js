let total = prompt("كم قيمة الميراث ؟");
let wives = 0;
let dad = 0;
let mom = 0;
let sons = 0;
let doughters = 0;
let wivesShare = 0;
let dadShare = 0;
let momShare = 0;
let sonShare = 0;
let doughterShare = 0;

if (total >= 1) {
  let married = confirm("هل المتوفى متزوج ؟");
  if (married == true) {
    wives = prompt("كم عدد الزوجات ؟");
  } else {
    wives = 0;
  }

  let dadAlive = confirm("هل الاب على قيد الحياة ؟");
  let momAlive = confirm("هل الام على قيد الحياة ؟");
  let hasChildren = confirm("هل لديه ابناء");
  if (hasChildren == true) {
    sons = prompt("كم عدد الابناء الذكور؟");
    doughters = prompt("كم عدد الابناء الاناث");
  } else {
    sons = 0;
    doughters = 0;
  }

  if (wives >= 1) {
    if (hasChildren == true) {
      wivesShare = (total * 1) / 8;
    } else {
      wivesShare = (total * 1) / 4;
    }
  } else {
    wives = 0;
  }

  if (momAlive == true) {
    if (hasChildren == true) {
      momShare = (total * 1) / 6;
    } else {
      momShare = (total * 1) / 3;
    }
  } else {
    momShare = 0;
  }

  if (dadAlive == true) {
    if (hasChildren == true) {
      dadShare = (total * 1) / 6;
    } else {
      dadShare = total - (wivesShare + momShare);
    }
  } else {
    dadShare = 0;
  }

  let remaining = total - (wivesShare + momShare + dadShare);
  if (hasChildren == true) {
    if (remaining > 0) {
      let parts = sons * 2 + doughters;
      if(sons > 0){
        sonShare = (remaining / parts ) * 2;
      }else{
        sonShare = 0;
      }

      if(doughters >0){
        doughterShare = remaining / parts;
      }else{
        doughterShare = 0;
      }
    } else {
      sonShare = 0;
      doughterShare = 0;
    }
  } else {
    sonShare = 0;
    doughterShare = 0;
  }

  document.writeln('توزيع الميراث' + "<br>");

  document.writeln("ميراث كل زوجة :" + (wivesShare / wives) + "<br>")
  document.writeln("ميراث الام :" + momShare + "<br>")
  document.writeln("ميراث الاب :" + dadShare + "<br>")
  document.writeln("ميراث الابناء الذكور :" + sonShare + "<br>")
  document.writeln("ميراث الابناء الاناث :" + doughterShare + "<br>")




} else {
  document.writeln("لا يوجد ميراث لتوزيعه ...");
}
