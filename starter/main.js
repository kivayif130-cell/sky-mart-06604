// 只负责展示目录。库存、订单、收款和七日结算由开发者实现。
const products = [
  { name: '草莓牛奶', cost: 6, price: 11 },
  { name: '菠萝包',   cost: 5, price: 10 },
  { name: '蜜桃汽水', cost: 4, price: 9 },
  { name: '饭团',     cost: 7, price: 13 }
];

let highlight;
try {
  highlight = createCounter(document.querySelector('#stage'));
} catch (error) {
  document.querySelector('#error').hidden = false;
  console.warn('无法初始化柜台', error.message);
}

const shelf = document.querySelector('#shelf');
function selectProduct(index) {
  const item = products[index];
  document.querySelector('#detail').textContent =
    item.name + '　进价 ' + item.cost + '　建议售价 ' + item.price;
  Array.from(shelf.children).forEach((button, i) => {
    button.setAttribute('aria-pressed', String(index === i));
  });
  if (highlight) highlight(index);
}

products.forEach((item, index) => {
  const button = document.createElement('button');
  button.textContent = item.name;
  button.addEventListener('click', () => selectProduct(index));
  shelf.appendChild(button);
});
selectProduct(0);
