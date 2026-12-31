import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from "@/components/theme-provider"
import { Login } from './pages/Login/Login'
import { ProtectRoute } from './components/auth/ProtectRoute'
import { Dashboard } from './pages/Dashboard/Dashboard'
import { AdminUser } from './pages/AdminUser/AdminUser'
import { MainLayout } from './layouts/MainLayout'
import './App.css'
import { AuthProvider } from './providers/AuthProvider'
import { Order } from './pages/Order/Order'
import { ProductType } from './pages/ProductType/ProductType'
import { ProductStock } from './pages/ProductStock/ProductStock'
import { Blueprint } from './pages/Blueprint/Blueprint'
import { BlueprintEdit } from './pages/Blueprint/BlueprintEdit'
import { Brand } from './pages/Brand/Brand'
import { FilterGroup } from './pages/FilterGroup/FilterGroup'
import { FilterGroupEdit } from './pages/FilterGroup/FilterGroupEdit'
import { Product } from './pages/Product/Product'
import { ProductCreate } from './pages/Product/ProductCreate'


function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Routes>

        <Route path="/login" element={<Login />} />

        <Route element={<AuthProvider />}>
          <Route element={<ProtectRoute />}>

            <Route element={<MainLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="/admin-users" element={<AdminUser />} />
              <Route path="/product-types" element={<ProductType />} />
              <Route path="/product-stocks" element={<ProductStock />} />
              <Route path="/orders" element={<Order />} />

              <Route path="/blueprints" element={<Blueprint />} />
              <Route path="/blueprints/:id/edit" element={<BlueprintEdit />} />

              <Route path="/brands" element={<Brand />} />

              <Route path="/filter-groups" element={<FilterGroup />} />
              <Route path="/filter-groups/:id/edit" element={<FilterGroupEdit />} />

              <Route path="/products" element={<Product />} />
              <Route path="/products/create" element={<ProductCreate />} />
            </Route>

          </Route>
        </Route>


      </Routes>

    </ThemeProvider>
  )
}

export default App
