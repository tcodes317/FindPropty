import { useState } from "react";
import Home from "./components/Home.jsx";
import { Routes, Route } from "react-router-dom";
import PropertySales from "./components/PropertySales.jsx";
import PropertyRent from "./components/PropertyRent.jsx";
import Property from "./components/Property.jsx";
import PropertyII from "./components/PropertyII.jsx";
import Forum from "./components/Forum.jsx";
import ForumII from "./components/ForumII.jsx";
import ForumIII from "./components/ForumIII.jsx";
import SellProperty from "./components/SellProperty.jsx";
import Login from "./components/Login.jsx";
import ListProperty from "./components/ListProperty.jsx";
import PropertyType from "./components/PropertyType.jsx";
import PropertyTypeI from "./components/PropertyTypeI.jsx";
import PropertyTypeII from "./components/PropertyII.jsx";
import PropertyTypeIII from "./components/PropertyIII.jsx";
import FindPropty from "./components/FindPropty.jsx";
import Successful from "./components/Successfull.jsx";
import Account from "./components/Account.jsx";
import AccountMeg from "./components/AccountMeg.jsx";
import AccountMegComment from "./components/AccountMegComment.jsx";
import SavedProperty from "./components/SavedProperty.jsx";
import Profile from "./components/MyProfile.jsx";
import Preference from "./components/Preference.jsx";
import ChangePassword from "./components/ChangePassword.jsx";
import ChangeEmailAddress from "./components/ChangeEmail.jsx";
import Rating from "./components/Rating.jsx";
import Dashboard from "./components/Dashboard.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/propertysales" element={<PropertySales />} />
        <Route path="/propertyrent" element={<PropertyRent />} />
        <Route path="/property" element={<Property />} />
        <Route path="/propertyII" element={<PropertyII />} />
        <Route path="/forum" element={<Forum />} />
        <Route path="/forumII" element={<ForumII />} />
        <Route path="/forumIII" element={<ForumIII />} />
        <Route path="/sellproperty" element={<SellProperty />} />
        <Route path="/login" element={<Login />} />
        <Route path="/listproperty" element={<ListProperty />} />
        <Route path="/propertytype" element={<PropertyType />} />
        <Route path="/propertytypei" element={<PropertyTypeI />} />
        <Route path="/propertytypeii" element={<PropertyTypeII />} />
        <Route path="/propertytypeiii" element={<PropertyTypeIII />} />
        <Route path="/findpropty" element={<FindPropty />} />
        <Route path="/successful" element={<Successful />} />
        <Route path="/account" element={<Account />} />
        <Route path="/account-message" element={<AccountMeg />} />
        <Route path="/account-messages" element={<AccountMegComment />} />
        <Route path="/savedproperty" element={<SavedProperty />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/preference" element={<Preference />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/change-emailadd" element={<ChangeEmailAddress />} />
        <Route path="/rating" element={<Rating />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}

export default App;
