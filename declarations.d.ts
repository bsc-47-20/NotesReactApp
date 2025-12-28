declare module "*.png" {
  const value: any;
  export default value;
}

declare module "*.jpg" {
  const value: any;
  export default value;
}

declare module "*.svg" {
  import * as React from "react";
  const ReactComponent: React.FC<any>;
  export default ReactComponent;
}
