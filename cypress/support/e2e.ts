import '@testing-library/cypress/add-commands';
import 'cypress-axe';
import { register as registerCypressGrep } from '@cypress/grep';
import './commands';

registerCypressGrep();
