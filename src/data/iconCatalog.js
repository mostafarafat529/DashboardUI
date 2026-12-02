import {
  Activity, AlertCircle, AlertTriangle, AlignLeft, AppWindow, Archive, ArrowDown, ArrowDownRight,
  ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, AtSign, Award, BarChart3, Battery, Bell, BellOff, BookOpen,
  Bookmark, Box, Boxes, Briefcase, Brush, Calendar, CalendarDays, Camera, Check, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Clock, Cloud, Code2, Codepen, Coffee, Compass,
  Component, Copy, Cpu, CreditCard, Crop, Database, Download, Edit, ExternalLink, Eye, EyeOff,
  Facebook, File, FileText, Filter, Flag, Folder, Gift, GitBranch, GitCommit, Globe, Grid2X2,
  HardDrive, Headphones, Heart, HelpCircle, History, Home, Image, Inbox, Info, Instagram, Key,
  Laptop, Layers, LayoutDashboard, Lightbulb, Link2, List, Loader2, Lock, LogIn, LogOut, Mail,
  MapPin, Maximize2, Medal, Menu, MessageCircle, Mic, Minimize2, Minus, Monitor, Moon, MoreHorizontal,
  MoreVertical, MousePointer2, Move, Music2, Package, Palette, Paperclip, Pause, Pen, Pencil, Phone,
  PieChart, Play, Plus, Printer, RefreshCw, Repeat, RotateCcw, Save, Search, Send, Server, Settings,
  Settings2, Share2, Shield, ShieldCheck, ShoppingBag, ShoppingCart, SlidersHorizontal, Smartphone,
  Sparkles, Star, StopCircle, Sun, Table2, Tag, Target, Terminal, ThumbsDown, ThumbsUp, Ticket,
  Trash2, TrendingDown, TrendingUp, Truck, Trophy, Twitter, Type, Unlock, Upload, User, UserPlus,
  Users, Video, Volume2, Wallet, Wifi, X, XCircle, Zap, ZoomIn, ZoomOut,
} from 'lucide-react'

const ICON_MAP = {
  Activity, AlertCircle, AlertTriangle, AlignLeft, AppWindow, Archive, ArrowDown, ArrowDownRight,
  ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, AtSign, Award, BarChart3, Battery, Bell, BellOff, BookOpen,
  Bookmark, Box, Boxes, Briefcase, Brush, Calendar, CalendarDays, Camera, Check, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Clock, Cloud, Code2, Codepen, Coffee, Compass,
  Component, Copy, Cpu, CreditCard, Crop, Database, Download, Edit, ExternalLink, Eye, EyeOff,
  Facebook, File, FileText, Filter, Flag, Folder, Gift, GitBranch, GitCommit, Globe, Grid2X2,
  HardDrive, Headphones, Heart, HelpCircle, History, Home, Image, Inbox, Info, Instagram, Key,
  Laptop, Layers, LayoutDashboard, Lightbulb, Link2, List, Loader2, Lock, LogIn, LogOut, Mail,
  MapPin, Maximize2, Medal, Menu, MessageCircle, Mic, Minimize2, Minus, Monitor, Moon, MoreHorizontal,
  MoreVertical, MousePointer2, Move, Music2, Package, Palette, Paperclip, Pause, Pen, Pencil, Phone,
  PieChart, Play, Plus, Printer, RefreshCw, Repeat, RotateCcw, Save, Search, Send, Server, Settings,
  Settings2, Share2, Shield, ShieldCheck, ShoppingBag, ShoppingCart, SlidersHorizontal, Smartphone,
  Sparkles, Star, StopCircle, Sun, Table2, Tag, Target, Terminal, ThumbsDown, ThumbsUp, Ticket,
  Trash2, TrendingDown, TrendingUp, Truck, Trophy, Twitter, Type, Unlock, Upload, User, UserPlus,
  Users, Video, Volume2, Wallet, Wifi, X, XCircle, Zap, ZoomIn, ZoomOut,
}

export const ICON_GROUPS = [
  { name: 'General', iconNames: ['Home', 'Search', 'Menu', 'Settings', 'Settings2', 'Bell', 'BellOff', 'User', 'UserPlus', 'Users', 'LogIn', 'LogOut', 'Heart', 'Star', 'Bookmark', 'Flag', 'Award', 'Trophy', 'Medal', 'Gift', 'Coffee', 'Lightbulb', 'Compass', 'Target', 'Ticket', 'HelpCircle', 'Info', 'AlertCircle', 'AlertTriangle', 'Check', 'CheckCircle2', 'X', 'XCircle', 'Plus', 'Minus', 'RefreshCw', 'Loader2', 'MoreHorizontal', 'MoreVertical', 'Inbox', 'Archive', 'Filter', 'History'] },
  { name: 'Navigation', iconNames: ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'ArrowUpRight', 'ArrowDownRight', 'ChevronLeft', 'ChevronRight', 'ChevronUp', 'ChevronDown', 'Move', 'Maximize2', 'Minimize2', 'ZoomIn', 'ZoomOut', 'MousePointer2', 'ExternalLink', 'Link2', 'Globe', 'MapPin', 'Compass'] },
  { name: 'Data & Charts', iconNames: ['Activity', 'BarChart3', 'PieChart', 'TrendingUp', 'TrendingDown', 'LayoutDashboard', 'Table2', 'Grid2X2', 'List', 'AlignLeft', 'Database', 'Server', 'Cpu', 'HardDrive', 'Cloud', 'Terminal', 'Code2', 'GitBranch', 'GitCommit', 'Component', 'Boxes', 'Box', 'Layers'] },
  { name: 'Files & Editing', iconNames: ['File', 'FileText', 'Folder', 'Paperclip', 'Download', 'Upload', 'Save', 'Printer', 'Copy', 'Edit', 'Pencil', 'Pen', 'Brush', 'Palette', 'Crop', 'Type', 'Eye', 'EyeOff', 'Trash2', 'RotateCcw'] },
  { name: 'Communication', iconNames: ['Mail', 'Phone', 'MessageCircle', 'Share2', 'Send', 'AtSign', 'Instagram', 'Twitter', 'Facebook', 'Video', 'Mic', 'Volume2', 'Headphones', 'Music2', 'Play', 'Pause', 'StopCircle', 'Repeat'] },
  { name: 'Commerce', iconNames: ['ShoppingCart', 'ShoppingBag', 'CreditCard', 'Wallet', 'Package', 'Truck', 'Tag', 'Briefcase', 'Shield', 'ShieldCheck', 'Lock', 'Unlock', 'Key'] },
  { name: 'Devices & Time', iconNames: ['Calendar', 'CalendarDays', 'Clock', 'Laptop', 'Monitor', 'Smartphone', 'Battery', 'Wifi', 'Camera', 'Image', 'AppWindow', 'Sun', 'Moon', 'BookOpen', 'Codepen'] },
]

// Drop icon names not present in the installed lucide-react version.
export const ICON_CATEGORIES = ICON_GROUPS.map((group) => ({
  name: group.name,
  icons: group.iconNames.filter((name) => Boolean(ICON_MAP[name])).map((name) => ({ name, Icon: ICON_MAP[name] })),
})).filter((group) => group.icons.length > 0)

export const ALL_ICONS = [...new Map(
  ICON_CATEGORIES.flatMap((group) => group.icons).map((icon) => [icon.name, icon])
).values()]

export function getIconComponent(name) {
  return ICON_MAP[name]
}

export const ICON_COUNT = ALL_ICONS.length
