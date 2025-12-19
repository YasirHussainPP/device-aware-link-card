import {
  BaseImageCardView,
  IExternalLinkCardAction,
  IImageCardParameters
} from '@microsoft/sp-adaptive-card-extension-base';
 
import {
  ICopilotpocAdaptiveCardExtensionProps,
  ICopilotpocAdaptiveCardExtensionState
} from '../CopilotpocAdaptiveCardExtension';
 
export class CardView extends BaseImageCardView<
  ICopilotpocAdaptiveCardExtensionProps,
  ICopilotpocAdaptiveCardExtensionState
> {
 
  public get data(): IImageCardParameters {
    return {
      primaryText: this.properties.primaryText || "Your everyday AI Companion",
      imageUrl: this.properties.imageUrl,
      title: this.properties.title
    };
  }
 
  public get onCardSelection(): IExternalLinkCardAction | undefined {
    const isMobile = this._isMobileDevice();
 
    const mobileLink = this.properties.mobileUrl || "https://m.example.com";
    const desktopLink = this.properties.desktopUrl || "https://www.example.com";
 
    return {
      type: 'ExternalLink',
      parameters: { target: isMobile ? mobileLink : desktopLink }
    };
  }

  private _isMobileDevice(): boolean {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
      return false;
    }
 
    return /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
      navigator.userAgent.toLowerCase()
    );
  }
}


