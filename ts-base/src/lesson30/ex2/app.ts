import UserClass from './User';
import { log as logger } from './analytics';

const user = new UserClass('Олена');
logger(user.greet());