export interface Menu {
    id?: number;
    parentId?: number;
    title?: string;
    url?: string;
    displayOrder?: number;
    iconClass?: string;
    has2ndLevelChild?: boolean;
    has3rdLevelChild?: boolean;
    badgeType?: string;
    badgeValue?: string;
    active?: boolean;
    bookmark?: boolean;
    subMenuList?: Menu[];
  }