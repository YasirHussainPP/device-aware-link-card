
import type { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
import { CardView } from './cardView/CardView';
import { CopilotpocPropertyPane } from './CopilotpocPropertyPane';

export interface ICopilotpocAdaptiveCardExtensionProps {
  title: string;
  primaryText: string;
  imageUrl: string;
  mobileUrl: string;
  desktopUrl: string;
}

export interface ICopilotpocAdaptiveCardExtensionState {

}

const CARD_VIEW_REGISTRY_ID = 'Copilotpoc_CARD_VIEW';

export default class CopilotpocAdaptiveCardExtension extends BaseAdaptiveCardExtension<
  ICopilotpocAdaptiveCardExtensionProps,
  ICopilotpocAdaptiveCardExtensionState
> {
  private _deferredPropertyPane: CopilotpocPropertyPane | undefined;

  public async onInit(): Promise<void> {
    if (!this.properties.title) this.properties.title = 'Copilot Web';
    if (!this.properties.primaryText) this.properties.primaryText = 'Your everyday AI Companion';
    if (this.properties.mobileUrl === undefined) this.properties.mobileUrl = '';
    if (this.properties.desktopUrl === undefined) this.properties.desktopUrl = '';

    const device = this.context.deviceContext;
    this.state = { device };

    console.log("Device: ", device)

    this.cardNavigator.register(CARD_VIEW_REGISTRY_ID, () => new CardView());

  }

  protected loadPropertyPaneResources(): Promise<void> {
    return import('./CopilotpocPropertyPane')
      .then(c => { this._deferredPropertyPane = new c.CopilotpocPropertyPane(); });
  }

  protected renderCard(): string | undefined { return CARD_VIEW_REGISTRY_ID; }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return this._deferredPropertyPane?.getPropertyPaneConfiguration() as IPropertyPaneConfiguration;
  }
}

