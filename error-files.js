// Test file với các vi phạm coding convention

// Vi phạm 1: Không có proper error handling
function riskyOperation(data) {
  return JSON.parse(data);
}

// Vi phạm 2: Sử dụng var thay vì const/let
var globalVariable = 'This should use const or let';

// Vi phạm 3: Không có JSDoc
function calculateTotal(items) {
  let total = 0;
  for (var i = 0; i < items.length; i++) {
    // Vi phạm 4: Formatting kém, không có spaces
    total += items[i].price;
  }
  return total;
}

// Vi phạm 5: Console.log trong production code
console.log('This should not be in production');

// Vi phạm 6: Magic numbers
function checkUserAge(age) {
  if (age > 18) {
    return true;
  }
  return false;
}

// Vi phạm 7: Unused variable
const unusedVariable = 'never used';

// Vi phạm 8: Empty catch block
function handleData() {
  try {
    riskyOperation('invalid json');
  } catch (e) {
    // Empty catch - bad practice
  }
}

module.exports = {
  riskyOperation,
  calculateTotal,
  checkUserAge,
  handleData,
};
