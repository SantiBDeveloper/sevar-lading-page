import { services } from "../services";
import landingPages from "./landing-pages";
import desarrolloWeb from "./desarrollo-web";
import automatizacionEmpresarial from "./automatizacion-empresarial";
import automatizacionIa from "./automatizacion-ia";
import softwarePersonalizado from "./software-personalizado";
import hostingMantenimiento from "./hosting-mantenimiento";

const contentById = {
  "landing-pages": landingPages,
  "desarrollo-web": desarrolloWeb,
  "automatizacion-empresarial": automatizacionEmpresarial,
  "automatizacion-ia": automatizacionIa,
  "software-personalizado": softwarePersonalizado,
  "hosting-mantenimiento": hostingMantenimiento,
};

// Card data (title, path, icon, description) plus the content of each page
export const servicePages = services.map((service) => ({
  ...service,
  ...contentById[service.id],
}));

export const getServiceById = (id) => services.find((service) => service.id === id);
