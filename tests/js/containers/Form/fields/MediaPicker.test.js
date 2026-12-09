// @flow
import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import fieldTypeDefaultProps from '../../../fieldTypeDefaultProps';

// Sulu's admin runs on MobX 4, where a computed value has observe(); the MobX 6 of the test setup lacks it.
jest.mock('mobx', () => {
    const mobx = jest.requireActual('mobx');

    return {
        ...mobx,
        computed: (...args) => {
            const value = mobx.computed(...args);

            if (typeof value === 'object' && value && !value.observe) {
                value.observe = (listener) => mobx.reaction(() => value.get(), listener);
            }

            return value;
        },
    };
});

jest.mock('sulu-admin-bundle/utils/Translator', () => ({
    translate: (key) => key,
}));

jest.mock('sulu-admin-bundle/stores/userStore', () => ({
    contentLocale: 'en',
}));

jest.mock('sulu-admin-bundle/components', () => ({
    Button: function Button({children, onClick}) {
        return <button onClick={onClick} type="button">{children}</button>;
    },
    Dialog: function Dialog({children, onCancel, onConfirm, open, title}) {
        return open
            ? (
                <div data-testid="dialog">
                    <h2>{title}</h2>
                    <p>{children}</p>
                    <button onClick={onConfirm} type="button">confirm</button>
                    <button onClick={onCancel} type="button">cancel</button>
                </div>
            )
            : null;
    },
    Icon: function Icon({name}) {
        return <i data-icon={name} />;
    },
    Loader: function Loader() {
        return <span data-testid="loader" />;
    },
}));

// The store loads the media by id over REST in Sulu; here it starts with a loaded media and records clear().
const mockStores = [];
jest.mock('sulu-admin-bundle/stores/SingleSelectionStore', () => {
    const {observable} = require('mobx');

    return class SingleSelectionStore {
        item;
        loading = false;
        locale;
        clear = jest.fn(() => {
            this.item = undefined;
        });
        loadItem = jest.fn();
        set = jest.fn();

        constructor(resourceKey, id, locale) {
            this.locale = locale;
            this.item = id ? {id, title: 'Poster', thumbnails: {}, url: '/media/poster.pdf'} : undefined;
            mockStores.push(this);

            return observable(this, {}, {deep: false});
        }
    };
});

jest.mock('sulu-media-bundle/containers/MediaSelectionOverlay', () => {
    const overlay = function MediaSelectionOverlay() {
        return null;
    };
    const listStore = () => ({
        clear: jest.fn(),
        clearSelection: jest.fn(),
        destroy: jest.fn(),
        select: jest.fn(),
        selections: [],
    });

    overlay.createMediaListStore = listStore;
    overlay.createCollectionListStore = listStore;

    return overlay;
});

import MediaPicker from '../../../../../src/Resources/js/containers/Form/fields/MediaPicker';

const formInspector = {locale: undefined};

function picker() {
    return (
        <MediaPicker
            {...fieldTypeDefaultProps}
            formInspector={formInspector}
            onChange={jest.fn()}
            schemaOptions={{}}
            value={{id: 7}}
        />
    );
}

// The @observable/@action decorators of the field need MobX 4 to re-render on their own; with the MobX 6 of the
// test setup the component is rendered again by hand after each click.
function renderPicker() {
    const {rerender} = render(picker());

    return () => rerender(picker());
}

describe('MediaPicker', () => {
    test('The button removes the selection, not the media', () => {
        renderPicker();

        expect(screen.getByText('sulu_admin_extras.media_picker.remove_selection')).toBeInTheDocument();
        expect(screen.queryByText('sulu_media.delete_media')).toBeNull();
    });

    test('The dialog explains that the file stays in the media library', () => {
        const refresh = renderPicker();

        fireEvent.click(screen.getByText('sulu_admin_extras.media_picker.remove_selection'));
        refresh();

        expect(screen.getByText('sulu_admin_extras.media_picker.remove_selection_title')).toBeInTheDocument();
        expect(screen.getByText('sulu_admin_extras.media_picker.remove_selection_text')).toBeInTheDocument();
        expect(screen.queryByText('sulu_media.delete_media_warning_text')).toBeNull();
    });

    test('Confirming only clears the selection of the field', () => {
        mockStores.length = 0;
        const refresh = renderPicker();

        fireEvent.click(screen.getByText('sulu_admin_extras.media_picker.remove_selection'));
        refresh();
        fireEvent.click(screen.getByText('confirm'));
        refresh();

        expect(mockStores[0].clear).toHaveBeenCalledTimes(1);
        expect(screen.queryByTestId('dialog')).toBeNull();
    });
});
