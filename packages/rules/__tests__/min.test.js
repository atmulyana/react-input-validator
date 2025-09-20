/**
 * https://github.com/atmulyana/react-input-validator
 */
import {min} from '../min';

test('validation: min on number', () => {
    let val = min(5);
    expect(val.setValue(4).validate().isValid).toBe(false);
    expect(val.setValue(5).validate().isValid).toBe(true);
    expect(val.setValue(6).validate().isValid).toBe(true);
    val = min(() => 5);
    expect(val.setValue(4).validate().isValid).toBe(false);
    expect(val.setValue(5).validate().isValid).toBe(true);
    expect(val.setValue(6).validate().isValid).toBe(true);
});

test('validation: min on string', () => {
    const val = min('e');
    expect(val.setValue('d').validate().isValid).toBe(false);
    expect(val.setValue('e').validate().isValid).toBe(true);
    expect(val.setValue('f').validate().isValid).toBe(true);
});

test('validation: min on Date', () => {
    const val = min(new Date(2022, 8, 10));
    expect(val.setValue(new Date(2022, 8, 9)).validate().isValid).toBe(false);
    expect(val.setValue(new Date(2022, 8, 10)).validate().isValid).toBe(true);
    expect(val.setValue(new Date(2022, 8, 11)).validate().isValid).toBe(true);
});

test('validation: number min againts different type value', () => {
    const val = min(5);
    expect(val.setValue('6').validate().isValid).toBe(false);
    expect(val.setValue(new Date(6)).validate().isValid).toBe(false);
});

test('validation: string min againts different type value', () => {
    const val = min('5');
    expect(val.setValue(6).validate().isValid).toBe(false);
    expect(val.setValue(new Date(6)).validate().isValid).toBe(false);
});

test('validation: Date min againts different type value', () => {
    const val = min(new Date(5));
    expect(val.setValue(6).validate().isValid).toBe(false);
    expect(val.setValue('6').validate().isValid).toBe(false);
});

test('validation: min param as a function (dynamic min value) which accesses the property of rule-bound object', () => {
    let val = min(function() {
        return this.inputValues.minVal;
    });
    val.inputValues = {
        minVal: 5,
    };
    expect(val.setValue(4).validate().isValid).toBe(false);
    expect(val.errorMessage).toBe('minimum 5');
    expect(val.setValue(5).validate().isValid).toBe(true);
    expect(val.setValue(6).validate().isValid).toBe(true);

    val = min(function() {
        return this.errorMessage ? 5 : 0;
    });
    expect(() => val.setValue(5).validate().isValid).toThrow();
    
    val = min(function() {
        if (this.value < 5) this.value = 5;
        return 5;
    });
    expect(() => val.setValue(4).validate().isValid).toThrow();
    expect(() => val.setValue(5).validate().isValid).not.toThrow();
});

test('validation: min param as a function (dynamic min value) which accesses the [recursive] method of rule-bound object', () => {
    let val = min(function() {
        this.validate();
        return this.isValid ? 5 : 0;
    });
    expect(() => val.setValue(5).validate().isValid).toThrow();

    val = min(function() {
        return this.min();
    });
    expect(() => val.setValue(5).validate().isValid).toThrow();
});