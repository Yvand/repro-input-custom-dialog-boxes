import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { BaseDialog, IDialogConfiguration } from '@microsoft/sp-dialog';
import { PrimaryButton, DefaultButton } from 'office-ui-fabric-react/lib/Button';
import { DialogFooter, DialogContent } from 'office-ui-fabric-react/lib/Dialog';
import { TextField } from '@fluentui/react/lib/TextField';

interface IColorPickerDialogContentProps {
  message: string;
  close: () => void;
  submit: () => void;
}

class ColorPickerDialogContent extends React.Component<IColorPickerDialogContentProps, {}> {

  constructor(props: any) {
    super(props);
  }

  public render(): JSX.Element {
    return <DialogContent
    title='Repro input focus'
    subText={this.props.message}
    onDismiss={this.props.close}
    showCloseButton={true}
    >
    <TextField label="Standard" />
    <DialogFooter>
        <DefaultButton text='Cancel' title='Cancel' onClick={this.props.close} />
        <PrimaryButton text='OK' title='OK' onClick={this.props.close} />
    </DialogFooter>
    </DialogContent>;
  }
}

export default class ColorPickerDialog extends BaseDialog {
  public message: string;

  public render(): void {
    ReactDOM.render(<ColorPickerDialogContent
    close={ this.close }
    message={ this.message }
    submit={ this._submit }
    />, this.domElement);
  }

  public getConfig(): IDialogConfiguration {
    return { isBlocking: false };
  }

  protected onAfterClose(): void {
    super.onAfterClose();

    // Clean up the element for the next dialog
    ReactDOM.unmountComponentAtNode(this.domElement);
  }

  private _submit = () => {
    this.close();
  }
}
