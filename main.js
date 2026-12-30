import '@ionic/core/css/ionic.bundle.css';
import { defineCustomElement as app } from '@ionic/core/components/ion-app.js';
import { defineCustomElement as content } from '@ionic/core/components/ion-content.js';
import { defineCustomElement as datetime } from '@ionic/core/components/ion-datetime.js';
import { initialize } from '@ionic/core/components';

initialize();
app();
content();
datetime();
