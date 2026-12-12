// @flow
import React from 'react';
import {observer} from 'mobx-react';
import {Input} from 'sulu-admin-bundle/components';
import {translate} from 'sulu-admin-bundle/utils/Translator';
import type {FieldTypeProps} from 'sulu-admin-bundle/types';

/**
 * Number field with a default value. An empty field stays empty in the data and shows the default as placeholder;
 * the website gets the default from NumberWithDefaultPropertyResolver.
 */
@observer
class NumberWithDefault extends React.Component<FieldTypeProps<number>> {
    handleChange = (value: ?string) => {
        const {onChange, onFinish} = this.props;
        const numValue = value !== undefined && value !== null && value !== '' ? parseFloat(value) : undefined;

        onChange(numValue === undefined || isNaN(numValue) ? undefined : numValue);
        onFinish();
    };

    render() {
        const {dataPath, error, value, schemaOptions} = this.props;
        const defaultValue = schemaOptions?.default_value?.value;
        const min = schemaOptions?.min?.value;
        const max = schemaOptions?.max?.value;
        const step = schemaOptions?.step?.value;
        const hasDefault = defaultValue !== undefined && defaultValue !== null && defaultValue !== '';

        return (
            <Input
                id={dataPath}
                max={max}
                min={min}
                onBlur={this.props.onFinish}
                onChange={this.handleChange}
                placeholder={hasDefault ? translate('sulu_admin_extras.number_with_default_placeholder', {value: defaultValue}) : undefined}
                step={step}
                type="number"
                valid={!error}
                value={value !== undefined && value !== null ? value : undefined}
            />
        );
    }
}

export default NumberWithDefault;
