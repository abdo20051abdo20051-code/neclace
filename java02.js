/* ===================== PRICES ===================== */
const prices = { 1: 700, 2: 1200, 3: 1600 };
let qty = 1;
let currentType = "قلب";

/* ===================== IMAGES BY TYPE ===================== */
const imagesByType = {
  heart: "6037299386573852169.jpg",
  butterfly: "6037299386573852176.jpg",
  moon: "6037299386573852179.jpg"
};

/* ===================== CHANGE MAIN IMAGE ===================== */
function changeImage(img){
  document.getElementById("mainImage").src = img.src;
}

/* ===================== SELECT TYPE ===================== */
function selectType(type, el){

  document.querySelectorAll(".type-card")
    .forEach(c => c.classList.remove("active"));

  el.classList.add("active");

  if(type === "heart") currentType = "قلب";
  if(type === "butterfly") currentType = "فراشة";
  if(type === "moon") currentType = "قمر";

  const mainImg = document.getElementById("mainImage");
  mainImg.src = imagesByType[type];

  mainImg.scrollIntoView({ behavior: "smooth", block: "center" });
  mainImg.classList.add("focus");
  setTimeout(() => mainImg.classList.remove("focus"), 400);
}

/* ===================== QUANTITY ===================== */
function changeQty(step){
  qty += step;

  if(qty < 1) qty = 1;
  if(qty > 3) qty = 3;

  document.getElementById("qtyValue").innerText = qty;
  document.getElementById("qty").value = qty;

  updatePrice();
}

function updatePrice(){
  document.getElementById("newPrice").innerText =
    prices[qty] + " دج";
}

/* ===================== DELIVERY TOGGLE ===================== */
function toggleDelivery(){

  const checked = document.getElementById("deliveryCheck").checked;
  const residence = document.getElementById("residence");

  document.getElementById("residenceBox")
    .classList.toggle("hidden", checked);

  document.getElementById("wilayaCommune")
    .classList.toggle("hidden", !checked);

  // required ذكي
  residence.required = !checked;
}

/* ===================== FORM SUBMIT ===================== */
function handleSubmit(){

  // تعبئة البيانات المخفية
  document.getElementById("f_type").value = currentType;
  document.getElementById("f_qty").value = qty;
  document.getElementById("f_price").value = prices[qty] + " دج";

  const deliveryChecked =
    document.getElementById("deliveryCheck").checked;

  let address = "";

  if(deliveryChecked){

    const wilaya = document.getElementById("wilaya");
    const commune = document.getElementById("commune");

    if(!wilaya.value || !commune.value){
      alert("⚠️ اختر الولاية والبلدية");
      return false;
    }

    address =
      wilaya.options[wilaya.selectedIndex].text +
      " - " +
      commune.options[commune.selectedIndex].text;

  } else {

    const residence = document.getElementById("residence").value;

    if(!residence){
      alert("⚠️ اختر الإقامة الجامعية");
      return false;
    }

    address = residence;
  }

  document.getElementById("f_address").value = address;

  return true; // مهم بزاف
}

/* ===================== ORDER AGAIN ===================== */
function orderAgain(){
  location.reload();
}

/* ===================== WILAYA & COMMUNE ===================== */
const wilayaSelect = document.getElementById("wilaya");
const communeSelect = document.getElementById("commune");
let communesData = [];

/* تحميل الولايات */
fetch("wilaya.json")
  .then(res => res.json())
  .then(data => {
    wilayaSelect.innerHTML =
      '<option value="">اختر الولاية</option>';

    data.forEach(w => {
      const opt = document.createElement("option");
      opt.value = w.id;
      opt.textContent = w.name;
      wilayaSelect.appendChild(opt);
    });
  });

/* تحميل البلديات */
fetch("commune.json")
  .then(res => res.json())
  .then(data => communesData = data);

/* عند تغيير الولاية */
wilayaSelect.addEventListener("change", () => {

  communeSelect.innerHTML =
    '<option value="">اختر البلدية</option>';
    communesData
    .filter(c =>
      String(c.wilaya_id) === String(wilayaSelect.value)
    )
    .forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.name;
      opt.textContent = c.name;
      communeSelect.appendChild(opt);
    });
});

/* ===================== INIT ===================== */
updatePrice();


const form = document.getElementById("orderForm");
const modal = document.getElementById("successModal");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // 🚫 نحبس الإرسال الكلاسيكي

  // نعبّي القيم المخفية
  document.getElementById("f_type").value = currentType;
  document.getElementById("f_qty").value = qty;
  document.getElementById("f_price").value = prices[qty] + " دج";

  let address = "";
  if (deliveryCheck.checked) {
    address =
      wilaya.options[wilaya.selectedIndex].text +
      " - " +
      commune.options[commune.selectedIndex].text;
  } else {
    address = document.getElementById("residence").value;
  }
  document.getElementById("f_address").value = address;

  // نبعث البيانات لـ FormSubmit (AJAX)
  const formData = new FormData(form);

  fetch("https://formsubmit.co/ajax/www.abdotouil.cr7@gmail.com", {
    method: "POST",
    body: formData,
    headers: {
      Accept: "application/json",
    },
  })
    .then((res) => res.json())
    .then(() => {
      // 🟢 نطلع البلاكة
      document.getElementById("s_type").innerText = currentType;
      document.getElementById("s_qty").innerText = qty;
      document.getElementById("s_price").innerText = prices[qty] + " دج";
      document.getElementById("s_address").innerText = address;

      modal.classList.remove("hidden");
    })
    .catch(() => {
    });
});

function openSummary(){

  // ✅ تحقق إجباري
  if(!document.getElementById("name").value.trim() ||
     !document.getElementById("phone").value.trim()){
    alert("⚠️ الاسم ورقم الهاتف إجباريين");
    return;
  }

  if(document.getElementById("deliveryCheck").checked){
    if(!document.getElementById("wilaya").value ||
       !document.getElementById("commune").value){
      alert("⚠️ اختر الولاية والبلدية");
      return;
    }
  }else{
    if(!document.getElementById("residence").value){
      alert("⚠️ اختر الإقامة");
      return;
    }
  }

  /* 🔄 نطلع Loader */
  const loader = document.getElementById("loader");
  loader.classList.remove("hidden");

  /* ⏳ Delay صغير يعطي إحساس احترافي */
  setTimeout(()=>{

    const type = currentType;
    const qty = document.getElementById("qtyValue").innerText;
    const price = document.getElementById("newPrice").innerText;

    let address = "";
    if(document.getElementById("deliveryCheck").checked){
      address =
        document.getElementById("wilaya").value +
        " - " +
        document.getElementById("commune").value;
    }else{
      address = document.getElementById("residence").value;
    }

    document.getElementById("m_type").innerText = type;
    document.getElementById("m_qty").innerText = qty;
    document.getElementById("m_price").innerText = price;
    document.getElementById("m_address").innerText = address;

    loader.classList.add("hidden"); // ❌ نحي Loader
    document.getElementById("orderModal").classList.remove("hidden"); // ✅ نفتح البلاكة

  }, 900); // ⏱️ 0.9 ثانية
}
if(navigator.vibrate){
  navigator.vibrate(60);
}