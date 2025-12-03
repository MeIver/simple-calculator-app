/**
 * Simple Calculator Tests
 */

const Calculator = require('./calculator.js');

function runTests() {
    console.log('Running Calculator Tests...\n');

    let passed = 0;
    let failed = 0;

    // Helper function for assertions
    function assert(condition, testName) {
        if (condition) {
            console.log(`✓ ${testName}`);
            passed++;
        } else {
            console.log(`✗ ${testName}`);
            failed++;
        }
    }

    // Test 1: Addition
    try {
        const calc1 = new Calculator();
        const result = calc1.add(5, 3);
        assert(result === 8, 'Addition: 5 + 3 = 8');
    } catch (error) {
        console.log(`✗ Addition test failed: ${error.message}`);
        failed++;
    }

    // Test 2: Subtraction
    try {
        const calc2 = new Calculator();
        const result = calc2.subtract(10, 4);
        assert(result === 6, 'Subtraction: 10 - 4 = 6');
    } catch (error) {
        console.log(`✗ Subtraction test failed: ${error.message}`);
        failed++;
    }

    // Test 3: Multiplication
    try {
        const calc3 = new Calculator();
        const result = calc3.multiply(7, 6);
        assert(result === 42, 'Multiplication: 7 × 6 = 42');
    } catch (error) {
        console.log(`✗ Multiplication test failed: ${error.message}`);
        failed++;
    }

    // Test 4: Division
    try {
        const calc4 = new Calculator();
        const result = calc4.divide(20, 4);
        assert(result === 5, 'Division: 20 ÷ 4 = 5');
    } catch (error) {
        console.log(`✗ Division test failed: ${error.message}`);
        failed++;
    }

    // Test 5: Division by zero
    try {
        const calc5 = new Calculator();
        calc5.divide(10, 0);
        console.log('✗ Division by zero should throw error');
        failed++;
    } catch (error) {
        assert(error.message === 'Division by zero', 'Division by zero throws error');
    }

    // Test 6: Clear calculator
    try {
        const calc6 = new Calculator();
        calc6.appendNumber('123');
        const result = calc6.clear();
        assert(result === '0', 'Clear calculator resets to 0');
    } catch (error) {
        console.log(`✗ Clear test failed: ${error.message}`);
        failed++;
    }

    // Test 7: Append number
    try {
        const calc7 = new Calculator();
        const result1 = calc7.appendNumber('5');
        const result2 = calc7.appendNumber('3');
        assert(result2 === '53', 'Append numbers: 5 + 3 = 53');
    } catch (error) {
        console.log(`✗ Append number test failed: ${error.message}`);
        failed++;
    }

    // Test 8: Delete last character
    try {
        const calc8 = new Calculator();
        calc8.appendNumber('123');
        const result = calc8.delete();
        assert(result === '12', 'Delete last character: 123 → 12');
    } catch (error) {
        console.log(`✗ Delete test failed: ${error.message}`);
        failed++;
    }

    // Test 9: Compute operation
    try {
        const calc9 = new Calculator();
        calc9.appendNumber('10');
        calc9.chooseOperation('+');
        calc9.appendNumber('5');
        const result = calc9.compute();
        assert(result === '15', 'Compute: 10 + 5 = 15');
    } catch (error) {
        console.log(`✗ Compute test failed: ${error.message}`);
        failed++;
    }

    // Test 10: Complex calculation
    try {
        const calc10 = new Calculator();
        calc10.appendNumber('12');
        calc10.chooseOperation('×');
        calc10.appendNumber('3');
        calc10.compute();
        calc10.chooseOperation('-');
        calc10.appendNumber('6');
        const result = calc10.compute();
        assert(result === '30', 'Complex: (12 × 3) - 6 = 30');
    } catch (error) {
        console.log(`✗ Complex calculation test failed: ${error.message}`);
        failed++;
    }

    // Test 11: Decimal numbers
    try {
        const calc11 = new Calculator();
        calc11.appendNumber('3');
        calc11.appendNumber('.');
        calc11.appendNumber('14');
        calc11.chooseOperation('+');
        calc11.appendNumber('2');
        const result = calc11.compute();
        assert(parseFloat(result) === 5.14, 'Decimal: 3.14 + 2 = 5.14');
    } catch (error) {
        console.log(`✗ Decimal test failed: ${error.message}`);
        failed++;
    }

    // Test 12: Get display number formatting
    try {
        const calc12 = new Calculator();
        const formatted1 = calc12.getDisplayNumber('1234567');
        const formatted2 = calc12.getDisplayNumber('1234.56');
        assert(formatted1 === '1,234,567', 'Format large number with commas');
        assert(formatted2 === '1,234.56', 'Format decimal number');
    } catch (error) {
        console.log(`✗ Display formatting test failed: ${error.message}`);
        failed++;
    }

    // Test 13: Update display
    try {
        const calc13 = new Calculator();
        calc13.appendNumber('25');
        calc13.chooseOperation('×');
        calc13.appendNumber('4');
        const display = calc13.updateDisplay();
        assert(display === '25 × 4', 'Update display shows operation');
    } catch (error) {
        console.log(`✗ Update display test failed: ${error.message}`);
        failed++;
    }

    // Test 14: Keyboard input handling
    try {
        const calc14 = new Calculator();
        calc14.handleKeyboardInput('5');
        calc14.handleKeyboardInput('+');
        calc14.handleKeyboardInput('3');
        const result = calc14.handleKeyboardInput('Enter');
        assert(result === '8', 'Keyboard input: 5 + 3 = 8 (Enter key)');
    } catch (error) {
        console.log(`✗ Keyboard input test failed: ${error.message}`);
        failed++;
    }

    // Test 15: Multiple operations
    try {
        const calc15 = new Calculator();
        calc15.appendNumber('100');
        calc15.chooseOperation('-');
        calc15.appendNumber('25');
        calc15.compute();
        calc15.chooseOperation('÷');
        calc15.appendNumber('3');
        const result = calc15.compute();
        assert(parseFloat(result).toFixed(2) === '25.00', 'Multiple operations: (100 - 25) ÷ 3 = 25');
    } catch (error) {
        console.log(`✗ Multiple operations test failed: ${error.message}`);
        failed++;
    }

    // Summary
    console.log('\n' + '='.repeat(50));
    console.log(`Test Results: ${passed} passed, ${failed} failed`);
    console.log('='.repeat(50));

    if (failed === 0) {
        console.log('✅ All tests passed!');
        process.exit(0);
    } else {
        console.log(`❌ ${failed} test(s) failed`);
        process.exit(1);
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    runTests();
}

module.exports = { runTests };