import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';

@Component({
    selector: "app-modal",
    templateUrl: "./modal.html",
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class Modal {
    readonly _title = input.required<string>()
    readonly _close = output<void>()

    onClose(): void {
        this._close.emit()
    }
}
