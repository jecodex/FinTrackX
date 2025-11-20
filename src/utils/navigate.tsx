import {
  CommonActions,
  createNavigationContainerRef,
} from '@react-navigation/native';

// export const navigationRef = createNavigationContainerRef();

// export async function navigate(routeName: string, params?: object) {
//   navigationRef.isReady();
//   if (navigationRef.isReady()) {
//     navigationRef.dispatch(CommonActions.navigate(routeName, params));
//   }
// }

export const navigationRef = createNavigationContainerRef();

type RouteType = string | { stack: string; screen: string; params?: object };

export function navigate(route: RouteType, params?: object) {
  if (!navigationRef.isReady()) return;

  if (typeof route === 'string') {
    navigationRef.dispatch(CommonActions.navigate(route, params));
  } else {
    navigationRef.dispatch(
      CommonActions.navigate(route.stack, {
        screen: route.screen,
        params: route.params ?? params,
      }),
    );
  }
}

export function goBack() {
  if (navigationRef.isReady() && navigationRef.canGoBack()) {
    navigationRef.goBack();
  }
}
