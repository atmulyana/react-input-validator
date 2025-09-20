/**
 * https://github.com/atmulyana/react-input-validator
 */
import type {ComparableType, IRule} from './Rule';
import {createReadOnlyRuleObj, type ReadOnlyRule} from './helpers';
import messages from './messages';
import ValidationRule from './ValidationRule';

export class Max extends ValidationRule<ComparableType> {
    constructor(max: ComparableType | ((this: ReadOnlyRule) => ComparableType)) {
        super();
        this.max = typeof(max) == 'function' ? max.bind(createReadOnlyRuleObj(this)) : max;
        this.setPriority(2);
    }

    max: ComparableType | (() => ComparableType);

    get errorMessage() {
        return this.lang(messages.max);
    }

    validate(): IRule<ComparableType> {
        const max = typeof(this.max) == 'function' ? this.max() : this.max; 
        let valType = typeof this.value,
            limitType = typeof max;
        if (valType == 'bigint') valType = 'number';
        if (limitType == 'bigint') limitType = 'number';

        if (limitType == valType && (
            valType == 'number' || 
            valType == 'string' || 
            (this.value instanceof Date && max instanceof Date)
        ))
            this.isValid = this.value <= max;
        else
            this.isValid = false;
        return this;
    }
}
export const max = (maxVal: ComparableType | ((this: ReadOnlyRule) => ComparableType)): Max => new Max(maxVal);
