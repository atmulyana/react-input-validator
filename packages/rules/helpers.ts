/**
 * https://github.com/atmulyana/react-input-validator
 */
import type {IRule} from "./Rule"

export type ReadOnlyRule = Readonly<{
    [F in keyof IRule as (
        NonNullable<IRule[F]> extends Function ? never :
        F extends 'errorMessage'               ? never :
                                                 F
    )]: IRule[F]
}>;

export function createReadOnlyRuleObj(rule: IRule) {
    return new Proxy({}, {
        get: (_, prop) => {
            if (prop == 'errorMessage') throw new Error('Cannot use `errorMessage` in this context');
            const val = (rule as any)[prop];
            if (typeof(val) == 'function') throw new Error(`Cannot call a method in this context (\`${prop.toString()}\` was invoked)`);
            return val;
        },
        set: () => {
            throw new Error('Not supported');
        }
    }) as ReadOnlyRule;
}