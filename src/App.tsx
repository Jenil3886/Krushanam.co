
import { HashRouter, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import SareesCollection from './pages/SareesCollection';
import ProductDetails from './pages/ProductDetails';
import ArtisanCooperatives from './pages/ArtisanCooperatives';
import ContactUs from './pages/ContactUs';
import Wishlist from './pages/Wishlist';
import TheArchive from './pages/TheArchive';
import FAQ from './pages/FAQ';
import UserProfile from './pages/UserProfile';
import FusionCollection from './pages/FusionCollection';
import PrivacyTerms from './pages/PrivacyTerms';
import YourBag from './pages/YourBag';
import AtelierServices from './pages/AtelierServices';
import ShippingReturns from './pages/ShippingReturns';
import TheStory from './pages/TheStory';
import Accessories from './pages/Accessories';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sarees" element={<SareesCollection />} />
        <Route path="/product" element={<ProductDetails />} />
        <Route path="/cooperatives" element={<ArtisanCooperatives />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/archive" element={<TheArchive />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/fusion" element={<FusionCollection />} />
        <Route path="/privacy" element={<PrivacyTerms />} />
        <Route path="/cart" element={<YourBag />} />
        <Route path="/services" element={<AtelierServices />} />
        <Route path="/shipping-and-returns" element={<ShippingReturns />} />
        <Route path="/story" element={<TheStory />} />
        <Route path="/accessories" element={<Accessories />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
