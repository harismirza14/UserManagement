import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import styles from './User.module.css'

const User = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingUser, setEditingUser] = useState(null)
  const [formData, setFormData] = useState({
    Name: '',    
    City: '',    
    gender: ''   
  })
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    fetchUsers()
  }, [user])

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('DemoApp')
        .select('*')
        .order('created_at', { ascending: false })  // created_at with underscore

      if (error) throw error
      setUsers(data || [])
    } catch (error) {
      console.error('Error fetching users:', error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      // Match your table column names exactly
      const newUser = {
        Name: formData.Name,    // Capital N
        City: formData.City,    // Capital C
        gender: formData.gender // Lowercase g
      }
      
      const { data, error } = await supabase
        .from('DemoApp')
        .insert([newUser])
        .select()

      if (error) throw error
      setUsers(prev => [data[0], ...prev])
      setFormData({ Name: '', City: '', gender: '' })
    } catch (error) {
      console.error('Error creating user:', error.message)
    }
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      const updatedUser = {
        Name: formData.Name,
        City: formData.City,
        gender: formData.gender
      }
      
      const { data, error } = await supabase
        .from('DemoApp')
        .update(updatedUser)
        .eq('id', editingUser.id)
        .select()

      if (error) throw error
      
      setUsers(users.map(user => 
        user.id === editingUser.id ? data[0] : user
      ))
      setEditingUser(null)
      setFormData({ Name: '', City: '', gender: '' })
    } catch (error) {
      console.error('Error updating user:', error.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return
    
    try {
      const { error } = await supabase
        .from('DemoApp')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      setUsers(users.filter(user => user.id !== id))
    } catch (error) {
      console.error('Error deleting user:', error.message)
    }
  }

  const handleEdit = (user) => {
    setEditingUser(user)
    setFormData({
      Name: user.Name,     
      City: user.City,    
      gender: user.gender 
    })
  }

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingText}>Loading...</div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.navbarContent}>
          <div className={styles.navbarTitle}>
            User Management
          </div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>
              Welcome, {user?.user_metadata?.name || user?.email}
            </span>
            <button
              onClick={handleLogout}
              className={styles.logoutButton}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className={styles.mainContent}>
        {/* Form for Create/Update */}
        <div className={styles.card}>
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle}>
              {editingUser ? 'Edit User' : 'Create New User'}
            </h3>
            <form onSubmit={editingUser ? handleUpdate : handleCreate} className={styles.form}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="Name">Name</label>
                  <input
                    type="text"
                    name="Name"
                    id="Name"
                    required
                    value={formData.Name}
                    onChange={(e) => setFormData({ ...formData, Name: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="City">City</label>
                  <input
                    type="text"
                    name="City"
                    id="City"
                    required
                    value={formData.City}
                    onChange={(e) => setFormData({ ...formData, City: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="gender">Gender</label>
                  <select
                    name="gender"
                    id="gender"
                    required
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className={styles.buttonGroup}>
                <button
                  type="submit"
                  className={styles.primaryButton}
                >
                  {editingUser ? 'Update' : 'Create'}
                </button>
                {editingUser && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingUser(null)
                      setFormData({ Name: '', City: '', gender: '' })
                    }}
                    className={styles.secondaryButton}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Users Table */}
        <div className={styles.card}>
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle}>
              Users List
            </h3>
<div className={styles.tableContainer}>
  <table className={styles.table}>
    <thead>
      <tr>
        <th>Name</th>
        <th>City</th>
        <th>Gender</th>
        <th>Created At</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {users.map((user) => (
        <tr key={user.id}>
          <td>{user.Name}</td>
          <td>{user.City}</td>
          <td>{user.gender}</td>
          <td>{user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</td>
          <td>
            <button onClick={() => handleEdit(user)} className={styles.editButton}>
              Edit
            </button>
            <button onClick={() => handleDelete(user.id)} className={styles.deleteButton}>
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
  {users.length === 0 && (
    <div className={styles.emptyState}>
      No users found. Create your first user!
    </div>
  )}
</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default User