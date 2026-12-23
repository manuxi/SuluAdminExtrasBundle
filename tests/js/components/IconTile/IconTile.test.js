// @flow
import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import IconTile from '../../../../src/Resources/js/components/IconTile/IconTile';

const content = '<svg viewBox="0 0 16 16"><path d="M1 2"/></svg>';

const renderTile = (props = {}) => {
    const onClick = jest.fn();
    render(<IconTile content={content} id="house" isSelected={false} onClick={onClick} {...props} />);

    return {onClick, tile: screen.getByRole('button')};
};

describe('IconTile', () => {
    // a real button gets focus, Enter and Space from the browser, without scrolling on Space
    test('is a real button that does not submit a form', () => {
        const {tile} = renderTile();

        expect(tile.tagName).toBe('BUTTON');
        expect(tile).toHaveAttribute('type', 'button');
    });

    test('selects on click', () => {
        const {onClick, tile} = renderTile();

        fireEvent.click(tile);

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(onClick).toHaveBeenCalledWith('house');
    });

    test('does not fail without a click handler', () => {
        const {tile} = renderTile({onClick: undefined});

        expect(() => fireEvent.click(tile)).not.toThrow();
    });

    test('tells screen readers whether the icon is selected', () => {
        const {tile} = renderTile({isSelected: true});

        expect(tile).toHaveAttribute('aria-pressed', 'true');
    });
});
