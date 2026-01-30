function checkLogin() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "" || pass === "") {
    document.getElementById("loginResult").innerText =
      "กรุณากรอกข้อมูลให้ครบ";
  } else {
    document.getElementById("loginResult").innerText =
      "Login สำเร็จ";
  }
}

function calcArea() {
  let w = document.getElementById("width").value;
  let h = document.getElementById("height").value;

  if (w === "" || h === "") {
    document.getElementById("areaResult").innerText =
      "กรุณากรอกตัวเลขให้ครบ";
  } else {
    let area = w * h;
    document.getElementById("areaResult").innerText =
      "พื้นที่ = " + area;
  }
}
const text = "ยินดีต้อนรับ";
const speed = 120;      // ความเร็วพิมพ์
const delay = 1500;     // หน่วงก่อนเริ่มใหม่

const el = document.getElementById("typeText");
let i = 0;

function typeText() {
  if (i <= text.length) {
    el.textContent = text.substring(0, i);
    i++;
    setTimeout(typeText, speed);
  } else {
    // พิมพ์ครบ → หาย → เริ่มใหม่
    setTimeout(() => {
      el.style.opacity = 0;

      setTimeout(() => {
        el.textContent = "";
        i = 0;
        el.style.opacity = 1;
        typeText();
      }, 400);

    }, delay);
  }
}

typeText();


typeEffect();

function changeBg() {
  const colors = ["#1abc9c", "#3498db", "#9b59b6", "#e74c3c", "#f39c12"];
  const random = Math.floor(Math.random() * colors.length);
  document.body.style.backgroundColor = colors[random];
}
