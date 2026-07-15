import { pool } from './database/mysql.js';
import { MySQLInspectionRepository } from './repositories/MySQLInspectionRepository.js';
import { MySQLUserRepository } from './repositories/MySQLUserRepository.js';
import { MySQLVehicleRepository } from './repositories/MySQLVehicleRepository.js';
import { BcryptPasswordService } from './services/BcryptPasswordService.js';
import { JwtTokenService } from './services/JwtTokenService.js';
import { AuthenticateUserUseCase } from '../application/use-cases/auth/AuthenticateUserUseCase.js';
import { GetCurrentUserUseCase } from '../application/use-cases/users/GetCurrentUserUseCase.js';
import { CreateInspectionUseCase } from '../application/use-cases/inspections/CreateInspectionUseCase.js';
import { DeleteInspectionUseCase } from '../application/use-cases/inspections/DeleteInspectionUseCase.js';
import { ListInspectionsUseCase } from '../application/use-cases/inspections/ListInspectionsUseCase.js';
import { UpdateInspectionUseCase } from '../application/use-cases/inspections/UpdateInspectionUseCase.js';
import { CreateVehicleUseCase } from '../application/use-cases/vehicles/CreateVehicleUseCase.js';
import { DeleteVehicleUseCase } from '../application/use-cases/vehicles/DeleteVehicleUseCase.js';
import { ListVehiclesUseCase } from '../application/use-cases/vehicles/ListVehiclesUseCase.js';
import { UpdateVehicleUseCase } from '../application/use-cases/vehicles/UpdateVehicleUseCase.js';

const userRepository = new MySQLUserRepository(pool);
const vehicleRepository = new MySQLVehicleRepository(pool);
const inspectionRepository = new MySQLInspectionRepository(pool);
const passwordService = new BcryptPasswordService();
const tokenService = new JwtTokenService();

export const container = {
  tokenService,
  authenticateUserUseCase: new AuthenticateUserUseCase({
    userRepository,
    passwordService,
    tokenService,
  }),
  getCurrentUserUseCase: new GetCurrentUserUseCase({ userRepository }),
  listVehiclesUseCase: new ListVehiclesUseCase({ vehicleRepository }),
  createVehicleUseCase: new CreateVehicleUseCase({ vehicleRepository }),
  updateVehicleUseCase: new UpdateVehicleUseCase({ vehicleRepository }),
  deleteVehicleUseCase: new DeleteVehicleUseCase({ vehicleRepository }),
  listInspectionsUseCase: new ListInspectionsUseCase({ inspectionRepository }),
  createInspectionUseCase: new CreateInspectionUseCase({ inspectionRepository }),
  updateInspectionUseCase: new UpdateInspectionUseCase({ inspectionRepository }),
  deleteInspectionUseCase: new DeleteInspectionUseCase({ inspectionRepository }),
};
