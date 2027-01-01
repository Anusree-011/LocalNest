import { createContext, useContext, useEffect, useMemo, useState, Children, isValidElement } from 'react';

const RouterContext = createContext(null);
const RouteContext = createContext({ params: {}, outlet: null });

function parseLocation() {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

function matchPattern(pattern, pathname) {
  if (!pattern || pattern === '*') return { matched: true, params: {} };
  const cleanPattern = pattern.replace(/\/+$/, '') || '/';
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPattern === cleanPath) return { matched: true, params: {} };

  const patternParts = cleanPattern.split('/').filter(Boolean);
  const pathParts = cleanPath.split('/').filter(Boolean);
  if (patternParts.length !== pathParts.length) return { matched: false, params: {} };

  const params = {};
  for (let i = 0; i < patternParts.length; i += 1) {
    const seg = patternParts[i];
    if (seg.startsWith(':')) {
      params[seg.slice(1)] = decodeURIComponent(pathParts[i]);
    } else if (seg !== pathParts[i]) {
      return { matched: false, params: {} };
    }
  }
  return { matched: true, params };
}

export function BrowserRouter({ children }) {
  const [location, setLocation] = useState(parseLocation);

  useEffect(() => {
    const onPopState = () => setLocation(parseLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to, { replace = false } = {}) => {
    const target = typeof to === 'string' ? to : '/';
    const url = new URL(target, window.location.origin);
    if (replace) {
      window.history.replaceState({}, '', `${url.pathname}${url.search}`);
    } else {
      window.history.pushState({}, '', `${url.pathname}${url.search}`);
    }
    setLocation({ pathname: url.pathname || '/', search: url.search || '' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const value = useMemo(
    () => ({ location, navigate }),
    [location]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

function findMatch(routes, pathname) {
  for (const node of Children.toArray(routes)) {
    if (!isValidElement(node)) continue;
    const { path, element, children: childRoutes } = node.props;

    if (childRoutes) {
      const nested = findMatch(childRoutes, pathname);
      if (nested) {
        return {
          element,
          params: nested.params,
          outlet: nested.node,
        };
      }
      continue;
    }

    const result = matchPattern(path, pathname);
    if (result.matched) {
      return {
        node: (
          <RouteContext.Provider value={{ params: result.params, outlet: null }}>
            {element}
          </RouteContext.Provider>
        ),
        params: result.params,
        outlet: null,
      };
    }
  }
  return null;
}

export function Routes({ children }) {
  const { location } = useContext(RouterContext);
  const match = findMatch(children, location.pathname);
  if (!match) return null;

  if (match.outlet !== null && match.element) {
    return (
      <RouteContext.Provider value={{ params: match.params, outlet: match.outlet }}>
        {match.element}
      </RouteContext.Provider>
    );
  }
  return match.node;
}

export function Route() {
  return null;
}

export function Outlet() {
  const { outlet } = useContext(RouteContext);
  return outlet;
}

export function Navigate({ to, replace = false }) {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(to, { replace });
  }, [to, replace]);
  return null;
}

export function useNavigate() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useNavigate must be used inside BrowserRouter');
  return ctx.navigate;
}

export function useParams() {
  const ctx = useContext(RouteContext);
  return ctx.params || {};
}

export function useSearchParams() {
  const { location, navigate } = useContext(RouterContext);
  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);

  const setSearchParams = (next, options = {}) => {
    const params = next instanceof URLSearchParams ? next : new URLSearchParams(next);
    const qs = params.toString();
    navigate(qs ? `${location.pathname}?${qs}` : location.pathname, options);
  };

  return [searchParams, setSearchParams];
}

export function Link({ to, onClick, children, ...rest }) {
  const navigate = useNavigate();

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

export function NavLink({ to, end = false, className, children, onClick, ...rest }) {
  const { location } = useContext(RouterContext);
  const isActive = end
    ? location.pathname === to
    : location.pathname === to || location.pathname.startsWith(`${to}/`);

  const resolvedClass = typeof className === 'function' ? className({ isActive }) : className;

  return (
    <Link to={to} className={resolvedClass} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
