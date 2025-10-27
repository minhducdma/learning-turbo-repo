function riskyOperation(data) {
  return JSON.parse(data);
}

var globalVariable = 'This should use const or let';

function calculateTotal(items) {
  let total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}

console.log('This should not be in production');

function checkUserAge(age) {
  if (age > 18) {
    return true;
  }
  return false;
}

const unusedVariable = 'never used';

function handleData() {
  try {
    riskyOperation('invalid json');
  } catch (e) {}
}

module.exports = {
  riskyOperation,
  calculateTotal,
  checkUserAge,
  handleData,
};
