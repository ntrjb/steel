const $ = id => document.getElementById(id);
$("wa").href = "https://wa.me/" + SHOP.wa + "?text=" + encodeURIComponent("你好，我想询问钢材报价");
if ($("tel")) {
  $("tel").textContent = "拨打 " + SHOP.tel;
  $("tel").href = "tel:" + SHOP.tel.replace(/[^+\d]/g, "");
  $("email").textContent = SHOP.email;
  $("form").onsubmit = e => {
    e.preventDefault();
    const f = e.target.elements;
    location.href = "mailto:" + SHOP.email + "?subject=" + encodeURIComponent("询价：" + f.n.value) +
      "&body=" + encodeURIComponent(f.m.value + "\n\n" + f.n.value + " " + f.p.value);
  };
}
