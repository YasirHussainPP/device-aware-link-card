import { IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import * as strings from 'CopilotpocAdaptiveCardExtensionStrings';

export class CopilotpocPropertyPane {
  public getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: strings.PropertyPaneDescription || 'Configure Copilot card' },
          groups: [
            {
              groupFields: [
                PropertyPaneTextField('title', { label: strings.TitleFieldLabel || 'Title' }),

                PropertyPaneTextField('primaryText', {
                  label: 'Primary Text',
                  multiline: true
                })
                ,PropertyPaneTextField('imageUrl', {
                  label: 'Image URL'
                }),

                PropertyPaneTextField('mobileUrl', { label: 'Mobile Copilot URL' }),
                PropertyPaneTextField('desktopUrl', { label: 'Desktop Copilot URL' }),
              ]
            }
          ]
        }
      ]
    };
  }
}


